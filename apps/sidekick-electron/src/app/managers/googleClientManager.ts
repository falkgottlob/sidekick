import {
  CodeChallengeMethod,
  CodeVerifierResults,
  OAuth2Client
} from "google-auth-library";

import {
  GOOGLE_PEOPLE_API_URL,
  HTTP_OK,
  SIDECAR_LOCAL_URL
} from "../utils/constants";
import { ElectronEvents } from "../events/electron.events";
import { extractUserInfo } from "../utils/helpers/authHelpers";
import { sendAuthEvent } from "../utils/helpers/eventHelpers";
import {
  DisplayUserInfo,
  GooglePersonResponse,
  StoreKey,
  UserRole
} from "@commure/sidekick-utils";
import { openChannelManager, StoreManager } from "./";
import { environment } from "../../environments/environment";

class GoogleClientManager {
  private OAuthClient = new OAuth2Client({
    clientId: environment.googleClientId,
    clientSecret: environment.googleClientSecret,
    redirectUri: SIDECAR_LOCAL_URL
  });
  private codeChallengeObject?: CodeVerifierResults;

  async getAuthUrl() {
    if (!this.OAuthClient) {
      throw new Error("An error occured initializing the OAuthClient");
    }
    if (!this.codeChallengeObject) {
      this.codeChallengeObject =
        await this.OAuthClient.generateCodeVerifierAsync();
    }
    let authURL = null;
    if (this.codeChallengeObject) {
      authURL = this.OAuthClient.generateAuthUrl({
        access_type: "offline",
        scope: ["email", "profile"],
        // @ts-ignore: Property 'codeChallenge' does not exist on type 'CodeChallengeMethod'.
        code_challenge: this.codeChallengeObject.codeChallenge,
        code_challenge_method: CodeChallengeMethod.S256
      });
    }
    return authURL;
  }

  async fetchPersonData() {
    // NOTE: setting GOOGLE_PEOPLE_API_URL directly in request leads to the error "does not exist in type 'GaxiosOptions'"
    const url = GOOGLE_PEOPLE_API_URL;
    try {
      if (
        this.OAuthClient &&
        Object.keys(this.OAuthClient.credentials).length !== 0
      ) {
        const result = await this.OAuthClient.request<GooglePersonResponse>({
          url
        });
        if (result?.status === HTTP_OK && result?.data) {
          const userInfo: DisplayUserInfo = extractUserInfo(result.data);
          StoreManager.setReactStoreValue(StoreKey.USER_INFO, userInfo);
          const uniqueDeviceId = StoreManager.getElectronStoreValue(
            StoreKey.UNIQUE_DEVICE_ID
          );
          try {
            const currentUser = await openChannelManager.user;
            await openChannelManager.updateOpenChannelUser({
              name: userInfo?.userName,
              email: userInfo?.userEmail,
              deviceId: uniqueDeviceId as string,
              ...(!currentUser?.customData?.sidekickRole && {
                // TODO: Change the role to UserRole.CLINICIAN once we can switch it through settings
                sidekickRole: UserRole.DEVELOPER
              })
            });
          } catch (e) {
            console.error(e);
          }
          ElectronEvents.clearAuthWindow(); // NOTE: clear GoogleAuth window once person fetch is complete
        }
      }
    } catch (error) {
      console.error(error);
    }
  }

  private setTokenExpiry(expiry_date: number | null | undefined) {
    if (expiry_date) {
      StoreManager.setElectronStoreValue(
        StoreKey.TOKEN_EXPIRY,
        new Date(expiry_date).toUTCString()
      );
    }
  }

  async refreshTokens() {
    if (!this.OAuthClient) {
      throw new Error("Trying to refresh tokens, missing oAuthClient");
    }
    let tokensResponse;
    try {
      tokensResponse = await this.OAuthClient.refreshAccessToken();
    } catch (e) {
      console.error(e);
    }
    if (tokensResponse?.res?.status !== HTTP_OK) {
      throw new Error("error refreshing access tokens");
    }
    const tokens = tokensResponse.res.data;
    this.OAuthClient.setCredentials(tokens);
    this.setTokenExpiry(tokens.expiry_date);
    await openChannelManager.authenticateOpenChannel(
      tokens.id_token,
      tokens.access_token
    );
  }

  async clearAuthCredentials(): Promise<boolean> {
    if (this.OAuthClient?.credentials.access_token) {
      try {
        await this.OAuthClient?.revokeCredentials();
        this.codeChallengeObject = undefined;
        this.clearAuthStoreValues();
        openChannelManager.clearAuthTokens();
        return true;
      } catch (e) {
        console.error(e);
      }
    }
    return false;
  }

  clearAuthStoreValues() {
    StoreManager.setReactStoreValue(StoreKey.IS_AUTHENTICATED, false);
    StoreManager.deleteFromReactStore(StoreKey.USER_INFO);
    StoreManager.deleteFromElectronStore(StoreKey.TOKEN_EXPIRY);
    StoreManager.deleteFromElectronStore(StoreKey.INACTIVE_TIME);
  }

  async getTokens(authRedirectUri: string) {
    const queryParams = new URL(authRedirectUri).searchParams;
    const code = queryParams.get("code");
    if (code && this.OAuthClient && this.codeChallengeObject) {
      StoreManager.setReactStoreValue(StoreKey.IS_AUTHENTICATED, true);
      ElectronEvents.removeSetBrowserView();
      try {
        const tokenObject = await this.OAuthClient.getToken({
          code,
          codeVerifier: this.codeChallengeObject.codeVerifier
        });
        const tokens = tokenObject.tokens;
        this.setTokenExpiry(tokens.expiry_date);
        this.OAuthClient.setCredentials(tokens);
        await openChannelManager.authenticateOpenChannel(
          tokens.id_token,
          tokens.access_token
        );
        sendAuthEvent();
      } catch (error) {
        console.error(error);
        StoreManager.setReactStoreValue(StoreKey.IS_AUTHENTICATED, false);
        ElectronEvents.clearAuthWindow();
      }
    } else {
      if (authRedirectUri.includes("error=access_denied#")) {
        ElectronEvents.removeSetBrowserView();
        ElectronEvents.clearAuthWindow();
      }
    }
  }
}

export const googleClientManager = new GoogleClientManager();
