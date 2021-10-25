import {
  DisplayUserInfo,
  GooglePersonResponse,
  StoreKey
} from "@commure/sidekick-utils";
import {
  CodeChallengeMethod,
  CodeVerifierResults,
  OAuth2Client
} from "google-auth-library";

import { environment } from "../../environments/environment";
import { ElectronEvents } from "../events";
import {
  GOOGLE_PEOPLE_API_URL,
  HTTP_OK,
  SIDECAR_LOCAL_URL,
  extractUserInfo,
  sendAuthEvent
} from "../utils";
import { openChannelManager, StoreManager } from "./";

class GoogleClientManager {
  private oAuthClient = new OAuth2Client({
    clientId: environment.googleClientId,
    clientSecret: environment.googleClientSecret,
    redirectUri: SIDECAR_LOCAL_URL
  });
  private codeChallengeObject?: CodeVerifierResults;

  async getAuthUrl() {
    if (!this.oAuthClient) {
      throw new Error("An error occured initializing the oAuthClient");
    }
    if (!this.codeChallengeObject) {
      this.codeChallengeObject =
        await this.oAuthClient.generateCodeVerifierAsync();
    }
    let authUrl = null;
    if (this.codeChallengeObject) {
      authUrl = this.oAuthClient.generateAuthUrl({
        access_type: "offline",
        scope: ["email", "profile"],
        // @ts-ignore: Property 'codeChallenge' does not exist on type 'CodeChallengeMethod'.
        code_challenge: this.codeChallengeObject.codeChallenge,
        code_challenge_method: CodeChallengeMethod.S256
      });
    }
    return authUrl;
  }

  async fetchPersonData() {
    // NOTE: setting GOOGLE_PEOPLE_API_URL directly in request leads to the error "does not exist in type 'GaxiosOptions'"
    const url = GOOGLE_PEOPLE_API_URL;
    try {
      if (
        this.oAuthClient &&
        Object.keys(this.oAuthClient.credentials).length !== 0
      ) {
        const result = await this.oAuthClient.request<GooglePersonResponse>({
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
              // TODO: PLAT2-7752 store data on a per device basis
              acceptedDeveloperTos:
                currentUser.customData?.acceptedDeveloperTos || false
            });
            // Successfully authenticated with Open Channel
            StoreManager.setReactStoreValue(
              StoreKey.AUTHENTICATED_WITH_OPEN_CHANNEL,
              true
            );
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

  private setTokenExpiry(expiryDate: number | null | undefined) {
    if (expiryDate) {
      StoreManager.setElectronStoreValue(
        StoreKey.TOKEN_EXPIRY,
        new Date(expiryDate).toUTCString()
      );
    }
  }

  async refreshTokens() {
    if (!this.oAuthClient) {
      throw new Error("Trying to refresh tokens, missing oAuthClient");
    }
    let tokensResponse;
    try {
      tokensResponse = await this.oAuthClient.refreshAccessToken();
    } catch (e) {
      console.error(e);
    }
    if (tokensResponse?.res?.status !== HTTP_OK) {
      throw new Error("error refreshing access tokens");
    }
    const tokens = tokensResponse.res.data;
    this.oAuthClient.setCredentials(tokens);
    this.setTokenExpiry(tokens.expiry_date);
    await openChannelManager.authenticateOpenChannel(
      tokens.id_token,
      tokens.access_token
    );
  }

  async clearAuthCredentials(): Promise<boolean> {
    if (this.oAuthClient?.credentials.access_token) {
      try {
        await this.oAuthClient?.revokeCredentials();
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
    StoreManager.setReactStoreValue(StoreKey.AUTHENTICATED_WITH_GOOGLE, false);
    StoreManager.deleteFromReactStore(StoreKey.AUTHENTICATED_WITH_OPEN_CHANNEL);
    StoreManager.deleteFromReactStore(StoreKey.USER_INFO);
    StoreManager.deleteFromElectronStore(StoreKey.TOKEN_EXPIRY);
    StoreManager.deleteFromElectronStore(StoreKey.INACTIVE_TIME);
    StoreManager.deleteFromReactStore(StoreKey.INSTALLED_APPS);
  }

  async getTokens(authRedirectUri: string) {
    const queryParams = new URL(authRedirectUri).searchParams;
    const code = queryParams.get("code");
    if (code && this.oAuthClient && this.codeChallengeObject) {
      StoreManager.setReactStoreValue(StoreKey.AUTHENTICATED_WITH_GOOGLE, true);
      ElectronEvents.removeSetBrowserView();
      try {
        const tokenObject = await this.oAuthClient.getToken({
          code,
          codeVerifier: this.codeChallengeObject.codeVerifier
        });
        const tokens = tokenObject.tokens;
        this.setTokenExpiry(tokens.expiry_date);
        this.oAuthClient.setCredentials(tokens);
        await openChannelManager.authenticateOpenChannel(
          tokens.id_token,
          tokens.access_token
        );
        sendAuthEvent();
      } catch (error) {
        console.error(error);
        StoreManager.setReactStoreValue(
          StoreKey.AUTHENTICATED_WITH_GOOGLE,
          false
        );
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
