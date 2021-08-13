import fetch from "node-fetch";
import { DisplayUserInfo, OpenChannelCSRFItems } from "@/renderer/types";

const openChannelSite = "https://dev.local.commure.com";
const externalAuthEndpoint =
  "https://client-api.openchannel.io/auth/external/token";
const userAccountEndpoint =
  "https://client-api.openchannel.io/v2/userAccounts/this";
const csrfTokenEndpoint = "https://client-api.openchannel.io/auth/csrf";

// TODO: correspond with OpenChannel to avoid needing this function
/**
 * example: response.headers.get("set-cookie") === "AWSALB=uypXcrPFlwTedcwmqXZ4p2kbPFH22YPv5hDGSSFrIS5jzNncW27uv6yNB7NFWsJQ3l2ASlLOv08YstOT/cLkSC9VuWqNHfdoleCQNtmEoayWm7lDW4YLK5Lkzg+w; Expires=Fri, 20 Aug 2021 04:37:19 GMT; Path=/, AWSALBCORS=uypXcrPFlwTedcwmqXZ4p2kbPFH22YPv5hDGSSFrIS5jzNncW27uv6yNB7NFWsJQ3l2ASlLOv08YstOT/cLkSC9VuWqNHfdoleCQNtmEoayWm7lDW4YLK5Lkzg+w; Expires=Fri, 20 Aug 2021 04:37:19 GMT; Path=/; SameSite=None; Secure, CSRF-TOKEN-dev.local.commure.com=d877d195-2746-4efd-9a46-36cf3d05f683; Path=/; Secure; HttpOnly; SameSite=None"
 * In order to get a successful user update we need to submit the values for:
 * AWSALB, AWSALBCORS, CSRF-TOKEN-dev.local.commure.com
 * */
const parseSetCookieArray = (setCookie: string[] | undefined): string => {
  const cookieItems: string[] = [];
  setCookie?.forEach(item => {
    const splitByComma = item.split(",");
    if (splitByComma.length > 1) {
      splitByComma.forEach(innerItem => {
        if (
          innerItem.includes("CSRF-TOKEN-dev.local.commure") ||
          innerItem.includes("AWSALBCORS")
        ) {
          cookieItems.push(innerItem);
        }
      });
    } else {
      if (item.startsWith("AWSALB")) {
        cookieItems.push(item);
      }
    }
  });

  return cookieItems.join(";");
};

export const getOpenChannelCSRF = async () => {
  const response = await fetch(csrfTokenEndpoint, {
    method: "GET",
    headers: { Origin: openChannelSite }
  });
  if (response.status !== 200) {
    throw new Error("An error occured fetching openChannel CSRF tokens");
  }
  if (typeof response.headers === "object") {
    const cookiesToParse = response.headers.get("set-cookie");
    const cookiesToStore = parseSetCookieArray(cookiesToParse?.split(";"));
    const token = response.headers.get("x-csrf-token");
    if (token === null) {
      throw new Error(
        "OpenChannelCSRF fetch did not return the expected token"
      );
    }
    return {
      token: token,
      cookie: cookiesToStore
    };
  } else {
    throw new Error(
      "The CSRF request did not return expected header structure"
    );
  }
};

export async function updateOpenChannelUser(
  userInfo: DisplayUserInfo,
  openChannelAccessToken: string,
  CSRFtoken: OpenChannelCSRFItems
) {
  if (!CSRFtoken.token || !CSRFtoken.cookie) {
    throw new Error("Trying to update user without a CSRFtoken object");
  }
  const body = JSON.stringify({
    customData: {
      name: userInfo.userName,
      email: userInfo.userEmail,
      customData: {
        googleUserId: userInfo.googleUserId
      }
    }
  });
  try {
    await fetch(userAccountEndpoint, {
      method: "PATCH",
      body,
      headers: {
        Origin: openChannelSite,
        "Content-Type": "application/json",
        "X-CSRF-TOKEN": CSRFtoken.token, //TODO: use electron-store to get current token
        Authorization: `Bearer ${openChannelAccessToken}`,
        Cookie: CSRFtoken.cookie
      }
    });
  } catch (error) {
    console.log(error);
  }
}

export async function authenticateOpenChannel(
  CSRFtoken: OpenChannelCSRFItems | undefined,
  idToken: string | null | undefined,
  accessToken: string | null | undefined
) {
  if (!CSRFtoken) {
    throw new Error("Missing CSRF token from OpenChannel");
  }
  if (!idToken || !accessToken) {
    throw new Error("Missing token information from Google");
  }
  const body = JSON.stringify({
    idToken: idToken,
    accessToken: accessToken
  });
  if (CSRFtoken.token && CSRFtoken.cookie) {
    try {
      const response = await fetch(externalAuthEndpoint, {
        method: "POST",
        body,
        headers: {
          Origin: openChannelSite,
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": CSRFtoken.token
        }
      });
      const responseData = await response.json();
      return responseData.accessToken;
    } catch (error) {
      console.log(error);
    }
  }
}
