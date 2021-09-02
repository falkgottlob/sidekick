import {
  OAuth2Client,
  CodeChallengeMethod,
  CodeVerifierResults
} from "google-auth-library";

import {
  SIDECAR_LOCAL_URL,
  GOOGLE_PEOPLE_API_URL,
  HTTP_OK
} from "../utils/constants";
import { ElectronEvents } from "../events/electron.events";
import { extractUserInfo, sendAuthEvent } from "../utils/helpers/authHelpers";
import {
  authenticateOpenChannel,
  getOpenChannelCSRF,
  getOpenChannelUserID,
  updateOpenChannelUser
} from "../utils/helpers/openChannelHelpers";
import {
  DisplayUserInfo,
  OpenChannelCSRFItems,
  GooglePersonResponse,
  StoreKey
} from "@sidekick/sidekick-utils";
import { StoreManager } from "../managers/store-manager";
import { environment } from "../../environments/environment";

export class GoogleClientManager {
  private OAuthClient?: OAuth2Client;
  private codeChallengeObject?: CodeVerifierResults;
  private openChannelAccessToken?: string;
  private csrfToken?: OpenChannelCSRFItems;

  constructor() {
    if (
      environment.googleClientId !== "" &&
      environment.googleClientSecret !== ""
    ) {
      process.env.GOOGLE_CLIENT_ID = environment.googleClientId;
      process.env.GOOGLE_CLIENT_SECRET = environment.googleClientSecret;
    }
  }

  async getAuthUrl() {
    if (!this.OAuthClient) {
      this.OAuthClient = new OAuth2Client({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        redirectUri: SIDECAR_LOCAL_URL
      });
    }
    if (!this.codeChallengeObject && this.OAuthClient) {
      this.codeChallengeObject =
        await this.OAuthClient.generateCodeVerifierAsync();
    }
    let authURL = null;
    if (this.OAuthClient && this.codeChallengeObject) {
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
          if (this.csrfToken && this.openChannelAccessToken) {
            updateOpenChannelUser(
              this.openChannelAccessToken,
              this.csrfToken
            ).catch(e => console.error(e));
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

  refreshTokens() {
    if (!this.OAuthClient) {
      throw new Error("Trying to refresh tokens, missing oAuthClient");
    }
    this.OAuthClient.refreshAccessToken()
      .then(async response => {
        if (response.res?.status !== HTTP_OK) {
          throw new Error("error refreshing access tokens");
        }
        const tokens = response.res.data;
        this.OAuthClient?.setCredentials(tokens);
        this.setTokenExpiry(tokens.expiry_date);
        this.openChannelAccessToken = await authenticateOpenChannel(
          this.csrfToken,
          tokens.id_token,
          tokens.access_token
        );
      })
      .catch(e => console.log(e));
  }

  async clearAuthCredentials(): Promise<boolean> {
    if (this.OAuthClient?.credentials.access_token) {
      try {
        await this.OAuthClient?.revokeCredentials();
        this.OAuthClient = undefined;
        this.codeChallengeObject = undefined;
        this.openChannelAccessToken = undefined;
        this.csrfToken = undefined;
        this.clearAuthStoreValues();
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
    StoreManager.deleteFromElectronStore(StoreKey.OPEN_CHANNEL_CREDENTIALS);
  }

  async getTokens(authRedirectUri: string) {
    const queryParams = new URL(authRedirectUri).searchParams;
    const code = queryParams.get("code");
    if (code && this.OAuthClient && this.codeChallengeObject) {
      StoreManager.setReactStoreValue(StoreKey.IS_AUTHENTICATED, true);
      ElectronEvents.removeSetBrowserView();
      this.csrfToken = await getOpenChannelCSRF();
      try {
        const tokenObject = await this.OAuthClient.getToken({
          code,
          codeVerifier: this.codeChallengeObject.codeVerifier
        });
        const tokens = tokenObject.tokens;
        this.setTokenExpiry(tokens.expiry_date);
        this.OAuthClient.setCredentials(tokens);
        this.openChannelAccessToken = await authenticateOpenChannel(
          this.csrfToken,
          tokens.id_token,
          tokens.access_token
        );
        if (this.openChannelAccessToken) {
          const openChannelUserID = await getOpenChannelUserID(
            this.openChannelAccessToken
          );
          StoreManager.setElectronStoreValue(
            StoreKey.OPEN_CHANNEL_CREDENTIALS,
            {
              userID: openChannelUserID,
              accessToken: this.openChannelAccessToken,
              csrfToken: this.csrfToken
            }
          );
        }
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
