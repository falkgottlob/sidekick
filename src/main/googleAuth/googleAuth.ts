import {
  OAuth2Client,
  CodeChallengeMethod,
  CodeVerifierResults
} from "google-auth-library";
import fetch from "node-fetch";
import { SIDECAR_URL, GOOGLE_PEOPLE_API_URL } from "../constants";
import {
  sendRouteToRedirect,
  removeSetBrowserView,
  sendUserInfo
} from "../main";
import { extractUserInfo } from "./authHelpers";
import { DisplayUserInfo } from "@/renderer/types";

export default class GoogleClientManager {
  private OAuthClient: OAuth2Client | undefined;
  private codeChallengeObject: CodeVerifierResults | undefined;

  constructor() {}

  async getAuthUrl() {
    if (!this.OAuthClient) {
      this.OAuthClient = new OAuth2Client({
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        redirectUri: SIDECAR_URL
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
        //@ts-ignore: Property 'codeChallenge' does not exist on type 'CodeChallengeMethod'.
        code_challenge: this.codeChallengeObject.codeChallenge,
        code_challenge_method: CodeChallengeMethod.S256
      });
    }
    return authURL;
  }
  async updateOpenChannelUser(userInfo: DisplayUserInfo) {
    const body = {
      name: userInfo.userName,
      email: userInfo.userEmail
    };
    try {
      await fetch(`https://market.openchannel.io/v2/users/${userInfo.userId}`, {
        method: "post",
        body: JSON.stringify(body),
        headers: {
          Origin: "https://sam-test.local.commure.com",
          "Content-Type": "application/json"
        }
      });
    } catch (error) {
      console.log(error);
    }
  }
  async fetchPersonData() {
    //NOTE: setting GOOGLE_PEOPLE_API_URL directly in request leads to the error "does not exist in type 'GaxiosOptions'"
    const url = GOOGLE_PEOPLE_API_URL;
    try {
      if (
        this.OAuthClient &&
        Object.keys(this.OAuthClient.credentials).length !== 0
      ) {
        const result = await this.OAuthClient.request({ url });
        if (result?.data) {
          //@ts-ignore: GaxiosResponse<unknown>.data: unknown. Argument of type 'unknown' is not assignable to parameter of type 'GooglePersonResponse'.
          const userInfo: DisplayUserInfo = extractUserInfo(result.data);
          sendUserInfo(userInfo);
          this.updateOpenChannelUser(userInfo);
          //TODO: place userInfo in OpenChannel & fetch userInfo from there for settings tab
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getTokens(authRedirectUri: string, CSRFtoken: string | null) {
    console.log("GoogleClientManager -> getTokens -> CSRFtoken", CSRFtoken);
    const queryParams = new URL(authRedirectUri).searchParams;
    const code = queryParams.get("code");
    if (code && this.OAuthClient && this.codeChallengeObject) {
      try {
        sendRouteToRedirect("/appView");
        const tokenObject = await this.OAuthClient.getToken({
          code,
          codeVerifier: this.codeChallengeObject.codeVerifier
        });
        this.OAuthClient.setCredentials(tokenObject.tokens);
        const idToken = tokenObject.tokens.id_token;
        console.log(
          "GoogleClientManager -> getTokens -> idToken",
          tokenObject.tokens
        );
        const accessToken = tokenObject.tokens.access_token;
        console.log(
          "GoogleClientManager -> getTokens -> accessToken",
          accessToken
        );
        const refreshToken = tokenObject.tokens.refresh_token;
        // console.log("TOKENS", tokenObject);
        if (idToken && accessToken && refreshToken && CSRFtoken) {
          await this.authenticateOpenChannel(
            CSRFtoken,
            idToken,
            accessToken,
            refreshToken
          );
          console.log("AFTER OPEN CHANNEL CALL");
        }
      } catch (error) {
        console.log(error);
      }
      removeSetBrowserView();
      //TODO: store tokens in OpenChannel
    }
  }

  async authenticateOpenChannel(
    CSRFtoken: string,
    idToken: string,
    accessToken: string,
    refreshToken: string
  ) {
    const body = {
      idToken: idToken,
      accessToken: accessToken
    };
    const response = await fetch(
      "https://client-api.openchannel.io/auth/external/token",
      {
        method: "post",
        body: JSON.stringify(body),
        headers: {
          Origin: "https://sam-test.local.commure.com",
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": CSRFtoken
        }
      }
    );
    //google auth automatically generates new access_tokens (unless we want to enable offline).
    //But the refresh_token is only present on initial auth, so storing it in openChannel just in case
    const refreshBody = {
      refreshToken: refreshToken
    };
    const refreshStore = await fetch(
      "https://client-api.openchannel.io/auth/refresh",
      {
        method: "post",
        body: JSON.stringify(refreshBody),
        headers: {
          Origin: "https://sam-test.local.commure.com",
          "Content-Type": "application/json"
        }
      }
    );
  }
}
