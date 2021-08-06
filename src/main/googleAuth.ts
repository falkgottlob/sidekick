import {
  OAuth2Client,
  CodeChallengeMethod,
  CodeVerifierResults
} from "google-auth-library";
import { SIDECAR_URL, GOOGLE_PEOPLE_API_URL } from "./constants";
import {
  sendRouteToRedirect,
  removeSetBrowserView,
  sendUserInfo
} from "./main";
import { DisplayUserInfo, GooglePersonResponse } from "@/renderer/types";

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

  private extractUserInfo(
    personResponse: GooglePersonResponse
  ): DisplayUserInfo {
    let userInfo = {
      userName: "",
      userEmail: ""
    };
    if (personResponse) {
      userInfo.userName = `${personResponse.names[0]?.givenName} ${personResponse.names[0]?.familyName}`;
      userInfo.userEmail = personResponse.emailAddresses[0]?.value;
    }
    return userInfo;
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
          sendUserInfo(this.extractUserInfo(result.data));
          //TODO: place userInfo in OpenChannel & fetch userInfo from there for settings tab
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
      try {
        sendRouteToRedirect("/appView");
        const tokenObject = await this.OAuthClient.getToken({
          code,
          codeVerifier: this.codeChallengeObject.codeVerifier
        });
        this.OAuthClient.setCredentials(tokenObject.tokens);
      } catch (error) {
        console.log(error);
      }
      removeSetBrowserView();
      //TODO: store tokens in OpenChannel
    }
  }
}
