import {
  OAuth2Client,
  CodeChallengeMethod,
  CodeVerifierResults
} from "google-auth-library";
import { BrowserWindow } from "electron";
import { SIDECAR_URL, SIDECAR_WIDTH, SIDECAR_HEIGHT } from "./constants";
import { showMainWindow, hideMainWindow } from "./main";

export function getOAuthClient() {
  return new OAuth2Client({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    redirectUri: SIDECAR_URL
  });
}

export function getAuthUrl(
  client: OAuth2Client,
  codeChallenge: CodeVerifierResults
) {
  return client.generateAuthUrl({
    access_type: "offline",
    scope: ["email", "profile"],
    code_challenge: codeChallenge.codeChallenge,
    code_challenge_method: CodeChallengeMethod.S256
  });
}

export async function getToken(
  oAuth2Client: OAuth2Client,
  codeChallenge: CodeVerifierResults,
  code: string
) {
  const tokenObject = await oAuth2Client.getToken({
    code,
    codeVerifier: codeChallenge.codeVerifier
  });
  console.log("getToken -> tokenObject", tokenObject);
  // Make sure to set the credentials on the OAuth2 client.
  oAuth2Client.setCredentials(tokenObject.tokens);
  // TODO: store tokens in new db
  console.info("Tokens acquired.");

  return oAuth2Client;
}

export const createGoogleAuthWindow = async () => {
  const googleAuthWindow = new BrowserWindow({
    width: SIDECAR_WIDTH,
    height: SIDECAR_HEIGHT
  });
  hideMainWindow();

  const oAuthClient = getOAuthClient();
  const codeChallenge = await oAuthClient.generateCodeVerifierAsync();
  const authUrl = getAuthUrl(oAuthClient, codeChallenge);

  googleAuthWindow.webContents.loadURL(authUrl);

  googleAuthWindow.webContents.on(
    "did-redirect-navigation",
    async function (event, authUrl) {
      const queryParams = new URL(authUrl).searchParams;
      const code = queryParams.get("code");
      if (code) {
        await getToken(oAuthClient, codeChallenge, code)
          .catch(e => {
            console.log(e);
          })
          .then(() => {
            googleAuthWindow.hide();
            showMainWindow();
            // TODO: store token in openChannel
          });
      }
    }
  );
};
