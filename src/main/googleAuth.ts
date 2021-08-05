import {
  OAuth2Client,
  CodeChallengeMethod,
  CodeVerifierResults
} from "google-auth-library";
import { SIDECAR_URL, GOOGLE_PEOPLE_API_URL } from "./constants";
import { sendRouteToRedirect, removeSetBrowserView } from "./main";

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

  async fetchUserInfo() {
    //NOTE: setting GOOGLE_PEOPLE_API_URL directly in request leads to the error "does not exist in type 'GaxiosOptions'"
    const url = GOOGLE_PEOPLE_API_URL;
    let result = {};
    if (this.OAuthClient) {
      const result = await this.OAuthClient.request({ url });
      console.log(result.data);
    }
    return result;
  }

  async getTokens(authRedirectUri: string) {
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
        console.info("Tokens acquired.");
      } catch (error) {
        console.log(error);
      }
      removeSetBrowserView();
      try {
        await this.fetchUserInfo();
      } catch (error) {
        console.log(error);
      }
      //TODO: store user's name and email along with tokens in OpenChannel
    }
    return;
  }
}
