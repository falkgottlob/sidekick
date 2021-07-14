import { net } from "electron";
import { v4 as uuidv4 } from "uuid";
import { OAuth2Client } from "google-auth-library";

// NOTE: what we would need for standard auth flow
// const state = uuidv4();
// const code_verifier = uuidv4();
// NOTE: code challenge is recommended to be the Base64URL (with no padding) encoded SHA256 hash of the code verifier. But for now just doing code_verifier
// const authorizationEndpoint = "https://accounts.google.com/o/oauth2/v2/auth";
// const tokenEndpoint = "https://www.googleapis.com/oauth2/v4/token";
// const userInfoEndpoint = "https://www.googleapis.com/oauth2/v3/userinfo";
// const code_challenge_method = "plain";
const redirect_uri = `http://localhost:9000`;
// const redirect_uri = "https://127.0.0.1:7000";

export function getOAuthClient() {
  return new OAuth2Client(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    redirect_uri
  );
}
export function getAuthUrl(client: any) {
  return client.generateAuthUrl({
    access_type: "offline",
    scope: "https://www.googleapis.com/auth/userinfo.profile"
  });
}

export async function getToken(oAuth2Client: any, code: string | null) {
  console.log("&&& INSIDE GETTOKEN &&&");

  return new Promise((resolve, reject) => {
    console.log("&&& INSIDE GETTOKEN PROMISE &&&");
    async () => {
      try {
        console.log("&&& INSIDE TRY &&&");
        console.log(oAuth2Client);

        const r = await oAuth2Client.getToken(code);
        console.log("getToken -> r", r);
        console.log("&&& INSIDE AND PAST AWAIT &&&");
        // Make sure to set the credentials on the OAuth2 client.
        oAuth2Client.setCredentials(r.tokens);
        console.info("Tokens acquired.");

        resolve(oAuth2Client);
      } catch (e) {
        reject(e);
      }
    };
  });
}
