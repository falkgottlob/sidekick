import {
  OAuth2Client,
  CodeChallengeMethod,
  CodeVerifierResults
} from "google-auth-library";
import { SIDECAR_URL } from "./constants";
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

  async getTokens(authRedirectUri: string) {
    const queryParams = new URL(authRedirectUri).searchParams;
    const code = queryParams.get("code");

    if (code && this.OAuthClient) {
      sendRouteToRedirect("/appView");
      const tokenObject = await this.OAuthClient.getToken(code).catch(err =>
        Promise.resolve(err)
      );
      this.OAuthClient.setCredentials(tokenObject.tokens);
      removeSetBrowserView();
      console.info("Tokens acquired.");
    }
    return;
  }
}
