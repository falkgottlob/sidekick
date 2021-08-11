import fetch from "node-fetch";
import { DisplayUserInfo } from "@/renderer/types";

const openChannelSite = "https://dev.local.commure.com";

export const getOpenChannelCSRF = async () => {
  const response = await fetch("https://client-api.openchannel.io/auth/csrf", {
    method: "get",
    headers: { Origin: openChannelSite }
  });
  return response.headers?.get("x-csrf-token");
};

export async function updateOpenChannelUser(userInfo: DisplayUserInfo) {
  const body = {
    name: userInfo.userName,
    email: userInfo.userEmail
  };
  try {
    await fetch(`https://market.openchannel.io/v2/users/${userInfo.userId}`, {
      method: "post",
      body: JSON.stringify(body),
      headers: {
        Origin: openChannelSite,
        "Content-Type": "application/json"
      }
    });
  } catch (error) {
    console.log(error);
  }
}
async function storeRefreshToken(refreshToken: string) {
  try {
    const response = await fetch(
      "https://client-api.openchannel.io/auth/refresh",
      {
        method: "post",
        body: JSON.stringify({
          refreshToken: refreshToken
        }),
        headers: {
          Origin: openChannelSite,
          "Content-Type": "application/json"
        }
      }
    );
  } catch (error) {
    console.log(error);
  }
}

export async function authenticateOpenChannel(
  CSRFtoken: string | null,
  idToken: string | null | undefined,
  accessToken: string | null | undefined,
  refreshToken: string | null | undefined
) {
  if (!CSRFtoken) {
    throw new Error("Missing CSRF token from OpenChannel");
  }
  if (!idToken || !accessToken || !refreshToken) {
    throw new Error("Missing token information from Google");
  }
  const body = {
    idToken: idToken,
    accessToken: accessToken
  };
  try {
    const response = await fetch(
      "https://client-api.openchannel.io/auth/external/token",
      {
        method: "post",
        body: JSON.stringify(body),
        headers: {
          Origin: openChannelSite,
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": CSRFtoken
        }
      }
    );
    //google auth automatically generates new access_tokens (unless we want to enable offline).
    //But the refresh_token is only present on initial auth, so storing it in openChannel just in case
    await storeRefreshToken(refreshToken);
  } catch (error) {
    console.log(error);
  }
}
