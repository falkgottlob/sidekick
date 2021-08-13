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
import {
  authenticateOpenChannel,
  getOpenChannelCSRF,
  updateOpenChannelUser
} from "./openChannelHelpers";
import { DisplayUserInfo, OpenChannelCSRFItems } from "@/renderer/types";

export default class GoogleClientManager {
  private OAuthClient: OAuth2Client | undefined;
  private codeChallengeObject: CodeVerifierResults | undefined;
  private idToken: string | null | undefined;
  private accessToken: string | null | undefined;
  private openChannelAccessToken: string | null | undefined;
  private csrfToken: OpenChannelCSRFItems | undefined;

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
          this.csrfToken &&
            this.openChannelAccessToken &&
            updateOpenChannelUser(
              userInfo,
              this.openChannelAccessToken,
              this.csrfToken
            );
        }
      }
    } catch (error) {
      console.log(error);
    }
  }

  async getTokens(authRedirectUri: string) {
    const queryParams = new URL(authRedirectUri).searchParams;
    const code = queryParams.get("code");
    if (code && this.OAuthClient && this.codeChallengeObject) {
      this.csrfToken = await getOpenChannelCSRF();
      try {
        sendRouteToRedirect("/appView");
        const tokenObject = await this.OAuthClient.getToken({
          code,
          codeVerifier: this.codeChallengeObject.codeVerifier
        });
        const tokens = tokenObject.tokens;
        this.OAuthClient.setCredentials(tokens);
        this.accessToken = tokens.access_token;
        this.idToken = tokens.id_token;
        this.openChannelAccessToken = await authenticateOpenChannel(
          this.csrfToken,
          this.idToken,
          this.accessToken
        );
      } catch (error) {
        console.log(error);
      }
      removeSetBrowserView();
    }
  }
}
