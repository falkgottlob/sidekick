import {
  OAuth2Client,
  CodeChallengeMethod,
  CodeVerifierResults
} from "google-auth-library";
import * as C from "../constants";
import { clearAuthWindow, removeSetBrowserView } from "../main";
import { extractUserInfo } from "./authHelpers";
import {
  authenticateOpenChannel,
  getOpenChannelCSRF,
  updateOpenChannelUser
} from "./openChannelHelpers";
import {
  DisplayUserInfo,
  OpenChannelCSRFItems,
  GooglePersonResponse
} from "@/renderer/types";
import { StoreManager } from "../store-manager";

export class GoogleClientManager {
  private OAuthClient?: OAuth2Client;
  private codeChallengeObject?: CodeVerifierResults;
  private openChannelAccessToken?: string;
  private csrfToken?: OpenChannelCSRFItems;

  async getAuthUrl() {
    if (!this.OAuthClient) {
      this.OAuthClient = new OAuth2Client({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        redirectUri: C.SIDECAR_URL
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
    const url = C.GOOGLE_PEOPLE_API_URL;
    try {
      if (
        this.OAuthClient &&
        Object.keys(this.OAuthClient.credentials).length !== 0
      ) {
        const result = await this.OAuthClient.request<GooglePersonResponse>({
          url
        });
        if (result?.status === C.HTTP_OK && result?.data) {
          const userInfo: DisplayUserInfo = extractUserInfo(result.data);
          StoreManager.setReactStoreValue(C.USER_INFO, userInfo);
          if (this.csrfToken && this.openChannelAccessToken) {
            updateOpenChannelUser(
              userInfo,
              this.openChannelAccessToken,
              this.csrfToken
            ).catch(e => console.error(e));
          }
          clearAuthWindow(); // NOTE: clear GoogleAuth window once person fetch is complete
        }
      }
    } catch (error) {
      console.error(error);
    }
  }

  private setTokenExpiry(expiry_date: number | null | undefined) {
    if (expiry_date) {
      StoreManager.setElectronStoreValue(
        C.TOKEN_EXPIRY,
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
        if (response.res?.status !== C.HTTP_OK) {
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
    StoreManager.setReactStoreValue(C.IS_AUTHENTICATED, false);
    StoreManager.deleteFromReactStore(C.USER_INFO);
    StoreManager.deleteFromElectronStore(C.TOKEN_EXPIRY);
    StoreManager.deleteFromElectronStore(C.INACTIVE_TIME);
  }

  async getTokens(authRedirectUri: string) {
    const queryParams = new URL(authRedirectUri).searchParams;
    const code = queryParams.get("code");
    if (code && this.OAuthClient && this.codeChallengeObject) {
      this.csrfToken = await getOpenChannelCSRF();
      try {
        const tokenObject = await this.OAuthClient.getToken({
          code,
          codeVerifier: this.codeChallengeObject.codeVerifier
        });
        const tokens = tokenObject.tokens;
        this.setTokenExpiry(tokens.expiry_date);
        this.OAuthClient.setCredentials(tokens);
        StoreManager.setReactStoreValue(C.IS_AUTHENTICATED, true);
        this.openChannelAccessToken = await authenticateOpenChannel(
          this.csrfToken,
          tokens.id_token,
          tokens.access_token
        );
        this.openChannelAccessToken &&
          StoreManager.setElectronStoreValue(C.OPEN_CHANNEL_CREDENTIALS, {
            accessToken: this.openChannelAccessToken,
            csrfToken: this.csrfToken
          });
      } catch (error) {
        console.error(error);
      }
      removeSetBrowserView();
    } else {
      if (authRedirectUri.includes("error=access_denied#")) {
        removeSetBrowserView();
        clearAuthWindow();
      }
    }
  }
}
