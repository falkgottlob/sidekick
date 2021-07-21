import {
  OAuth2Client,
  CodeChallengeMethod,
  CodeVerifierResults
} from "google-auth-library";

const redirectUri = "http://localhost:9000";

export function getOAuthClient() {
  return new OAuth2Client({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    redirectUri
  });
}

export function getAuthUrl(
  client: OAuth2Client,
  codeChallenge: CodeVerifierResults
) {
  return client.generateAuthUrl({
    access_type: "offline",
    scope: "https://www.googleapis.com/auth/userinfo.profile",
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
