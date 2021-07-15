import { OAuth2Client } from "google-auth-library";
// import { v4 as uuidv4 } from "uuid";
// // NOTE: what we would need for oAuth flow without Google-auth-library
// const state = uuidv4();
// const code_verifier = uuidv4();
// // NOTE: code challenge is recommended to be the Base64URL (with no padding) encoded SHA256 hash of the code verifier
// //const code_challenge = generateCodeChallenge();
// const authorizationEndpoint = "https://accounts.google.com/o/oauth2/v2/auth";
// const tokenEndpoint = "https://www.googleapis.com/oauth2/v4/token";
// const userInfoEndpoint = "https://www.googleapis.com/oauth2/v3/userinfo";
// const code_challenge_method = "plain";
const client_id = process.env.GOOGLE_CLIENT_ID;
const redirect_uri = `http://localhost:9000`;
// export const authRequestUrl = `${authorizationEndpoint}?response_type=code&scope=openid%20profile&redirect_uri=${redirect_uri}&client_id=${client_id}&state=${state}&code_challenge=${code_verifier}&code_challenge_method=${code_challenge_method}`;

// IOS client implementation
export function getOAuthClient() {
  return new OAuth2Client({
    clientId: client_id,
    redirectUri: redirect_uri
  });
}
// desktop client implementation
// export function getOAuthClient() {
//   return new OAuth2Client(
//     process.env.GOOGLE_CLIENT_ID,
//     process.env.GOOGLE_CLIENT_SECRET,
//     redirect_uri
//   );
// }
export function getAuthUrl(client: any) {
  return client.generateAuthUrl({
    access_type: "offline",
    scope: "https://www.googleapis.com/auth/userinfo.profile"
  });
}

export function getToken(oAuth2Client: any, code: string | null) {
  return new Promise(async (resolve, reject) => {
    try {
      const tokenObject = await oAuth2Client.getToken(code);
      console.log("getToken -> tokenObject", tokenObject);
      // Make sure to set the credentials on the OAuth2 client.
      oAuth2Client.setCredentials(tokenObject.tokens);
      // TODO: store tokens in new db
      console.info("Tokens acquired.");

      resolve(oAuth2Client);
    } catch (e) {
      reject(e);
    }
  });
}
