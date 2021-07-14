// import statik from "node-static";
// import getPort from "get-port";

// const getAvailablePort = async () => {
//   const port = await getPort({ port: 3000 });
//   console.log(port);
//   return port;
//   // Will use 3000 if available, otherwise fall back to a random port
// };
// var file = new statik.Server(`${__dirname}/public`);

// export const server_currentPort = getAvailablePort();

// require("http")
//   .createServer(function (request: any, response: any) {
//     request
//       .addListener("end", function () {
//         file.serve(request, response);
//       })
//       .resume();
//   })
//   .listen(server_currentPort);

import { net } from "electron";
import { v4 as uuidv4 } from "uuid";
// import * as utf8 from "utf8";
// import atob from "atob";
import { OAuth2Client } from "google-auth-library";
// import { app } from "electron";
// const http = require("http");
// const url = require("url");
// const open = require("open");
// const destroyer = require("server-destroy");

const state = uuidv4();
const code_verifier = uuidv4();
// code challenge is recommended to be the Base64URL (with no padding) encoded SHA256 hash of the code verifier. But for now just doing code_verifier
const authorizationEndpoint = "https://accounts.google.com/o/oauth2/v2/auth";
const tokenEndpoint = "https://www.googleapis.com/oauth2/v4/token";
const userInfoEndpoint = "https://www.googleapis.com/oauth2/v3/userinfo";
const code_challenge_method = "plain";
// const currentPort = getAvailablePort();
const redirect_uri = `http://localhost:9000`;

const client_id =
  "621651719326-rp3ut48dle8vht584snrk0oiede7qv45.apps.googleusercontent.com";
const client_secret = "EtDo68-5KJCPPCN51G8buI_g";

const authRequest = `${authorizationEndpoint}?response_type=code&scope=openid%20profile&${redirect_uri}&client_id=${client_id}&state=${state}&code_challenge=${code_verifier}&code_challenge_method=${code_challenge_method}`;
// function strToBytes(s: string) {
//   const bytes = [];
//   for (let i = 0; i < s.length; i += 1) {
//     bytes.push(s.charCodeAt(i));
//   }
//   return new Uint8Array(bytes);
// }
// export function utf8decode(u: Uint8Array): string {
//   return utf8.decode(String.fromCharCode.apply(null, Array.from(u)));
// }
// export function urlSafeBase64Decode(encoded: string): Uint8Array {
//   return base64Decode(encoded.replace(/_/g, "/").replace(/-/g, "+"));
// }
// export function base64Decode(encoded: string): Uint8Array {
//   return strToBytes(atob(encoded));
// }
// function another() {
//const request = net.request(authRequest);
// request.on("response", response => {
//   console.log(`STATUS: ${response.statusCode}`);
//   console.log(`HEADERS: ${response.headers}`);
//   // // console.log(`HeadersString: ${JSON.parse(response.headers.toString())}`);
//   response.on("data", chunk => {
//     //console.log(typeof chunk);
//     //console.log(typeof chunk.toString());
//     //const [, payload] = chunk.toString().split(".");
//     //console.log(chunk.toString());
//     // console.log(atob(chunk));
//     //console.log(typeof payload);
//     // console.log(payload);
//     // console.log(chunk);
//     // console.log(JSON.parse(payload));
//     // utf8decode(urlSafeBase64Decode(payload))
//   });
//   response.on("end", () => {
//     console.log("No more data in response.");
//   });
// });
// request.end();
// }

/**
 * Start by acquiring a pre-authenticated oAuth2 client.
 */
export default function startAuthRequest() {
  console.log("*****************");
  return getAuthenticatedClient();
  // Make a simple request to the People API using our pre-authenticated client. The `request()` method
  // takes an GaxiosOptions object.  Visit https://github.com/JustinBeckwith/gaxios.
  // const url = "https://people.googleapis.com/v1/people/me?personFields=names";
  // const res = await oAuth2Client.request({ url });
  // console.log(res.data);

  // // After acquiring an access_token, you may want to check on the audience, expiration,
  // // or original scopes requested.  You can do that with the `getTokenInfo` method.
  // const tokenInfo = await oAuth2Client.getTokenInfo(
  //   oAuth2Client.credentials.access_token
  // );
  // console.log(tokenInfo);
}
export function getNewURL(client: any) {
  return client.generateAuthUrl({
    access_type: "offline",
    scope: "https://www.googleapis.com/auth/userinfo.profile"
  });
}
export function getClient() {
  return new OAuth2Client(client_id, client_secret, redirect_uri);
}

/**
 * Create a new OAuth2Client, and go through the OAuth2 content
 * workflow.  Return the full client to the callback.
 */
function getAuthenticatedClient() {
  // return new Promise((resolve, reject) => {
  // return new Promise((resolve, reject) => {
  // create an oAuth client to authorize the API call.  Secrets are kept in a `keys.json` file,
  // which should be downloaded from the Google Developers Console.
  const oAuth2Client = new OAuth2Client(client_id, client_secret, redirect_uri);
  //console.log("getAuthenticatedClient -> oAuth2Client", oAuth2Client);

  // Generate the url that will be used for the consent dialog.
  const authorizeUrl = oAuth2Client.generateAuthUrl({
    access_type: "offline",
    scope: "https://www.googleapis.com/auth/userinfo.profile",
    code_challenge: code_verifier
  });

  return { authorizeUrl: authorizeUrl, client: OAuth2Client };
  //console.log("getAuthenticatedClient -> authorizeUrl", authorizeUrl);

  // const request = net.request(authorizeUrl);
  // //const request = net.request(authRequest);
  // request.on("error", (error: any) => {
  //   console.log(`ERROR: ${JSON.stringify(error)}`);
  // });
  // console.log("getAuthenticatedClient -> request", request);
  // request.on("response", response => {
  //   console.log("###############");
  //   console.log(response);
  //   console.log(`HEADERS: ${response.headers.toString()}`);
  //   response.on("data", chunk => {
  //     console.log(typeof chunk);
  //     console.log(chunk.toString());
  //   });

  //   // const qs = new URL(authorizeUrl, "http://localhost:3000").searchParams;
  //   // const code = qs.get("code");
  //   // console.log("getAuthenticatedClient -> code", code);
  //   //console.log("###############");
  //   //const r = await oAuth2Client.getToken(code);
  //   // Make sure to set the credentials on the OAuth2 client.
  //   //oAuth2Client.setCredentials(r.tokens);
  //   //console.info("Tokens acquired.");
  //   //resolve(oAuth2Client);
  // });

  // request.end();

  // Open an http server to accept the oauth callback. In this simple example, the
  // only request to our webserver is to /oauth2callback?code=<code>
  //   const server = http
  //     .createServer(async (req: any, res: any) => {
  //       try {
  //         if (req.url.indexOf("/oauth2callback") > -1) {
  //           // acquire the code from the querystring, and close the web server.
  //           const qs = new url.URL(req.url, "http://localhost:3000")
  //             .searchParams;
  //           const code = qs.get("code");
  //           console.log(`Code is ${code}`);
  //           res.end("Authentication successful! Please return to the console.");
  //           server.destroy();

  //           // Now that we have the code, use that to acquire tokens.
  //           const r = await oAuth2Client.getToken(code);
  //           // Make sure to set the credentials on the OAuth2 client.
  //           oAuth2Client.setCredentials(r.tokens);
  //           console.info("Tokens acquired.");
  //           resolve(oAuth2Client);
  //         }
  //       } catch (e) {
  //         reject(e);
  //       }
  //     })
  //     .listen(3000, () => {
  //       // open the browser to the authorize url to start the workflow
  //       open(authorizeUrl, { wait: false }).then((cp: any) => cp.unref());
  //     });
  //   destroyer(server);
  // });
  // });
}

export async function getToken(oAuth2Client: any, code: string | null) {
  console.log("&&& INSIDE TOKEN &&");

  return new Promise((resolve, reject) => {
    console.log("&&& INSIDE PROMISE &&");
    async () => {
      try {
        console.log("&&& INSIDE TRY &&");
        console.log(oAuth2Client);
        // Now that we have the code, use that to acquire tokens.
        const r = await oAuth2Client.getToken(code);
        console.log("getToken -> r", r);
        console.log("&&& INSIDE PAST AWAIT &&");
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
