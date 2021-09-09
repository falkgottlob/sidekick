import fetch from "node-fetch";
import { HTTP_OK } from "../utils/constants";
import { OpenChannelCSRFItems, OpenChannelUserObject, StoreKey } from "@sidekick/sidekick-utils";
import { StoreManager } from "./store-manager";

const OPENCHANNEL_SITE = "https://dev.local.commure.com";
const EXTERNAL_AUTH_ENDPOINT =
  "https://client-api.openchannel.io/auth/external/token";
const USER_ACCOUNT_ENDPOINT =
  "https://client-api.openchannel.io/v2/userAccounts/this";
const CSRF_TOKEN_ENDPOINT = "https://client-api.openchannel.io/auth/csrf";

class OpenChannelManager {
  openChannelAccessToken: string;
  private openChannelCsrfToken?: OpenChannelCSRFItems;

  get csrfToken(): Promise<OpenChannelCSRFItems> {
    if (!this.openChannelCsrfToken) {
      return this.getOpenChannelCSRF();
    }
    return Promise.resolve(this.openChannelCsrfToken);
  }

  // TODO: correspond with OpenChannel to avoid needing this function
  /**
   * example: response.headers.get("set-cookie") === "AWSALB=uypXcrPFlwTedcwmqXZ4p2kbPFH22YPv5hDGSSFrIS5jzNncW27uv6yNB7NFWsJQ3l2ASlLOv08YstOT/cLkSC9VuWqNHfdoleCQNtmEoayWm7lDW4YLK5Lkzg+w; Expires=Fri, 20 Aug 2021 04:37:19 GMT; Path=/, AWSALBCORS=uypXcrPFlwTedcwmqXZ4p2kbPFH22YPv5hDGSSFrIS5jzNncW27uv6yNB7NFWsJQ3l2ASlLOv08YstOT/cLkSC9VuWqNHfdoleCQNtmEoayWm7lDW4YLK5Lkzg+w; Expires=Fri, 20 Aug 2021 04:37:19 GMT; Path=/; SameSite=None; Secure, CSRF-TOKEN-dev.local.commure.com=d877d195-2746-4efd-9a46-36cf3d05f683; Path=/; Secure; HttpOnly; SameSite=None"
   * In order to get a successful POST/PATCH/PUT request we need to submit a header named 'Cookie' with values for:
   * AWSALB, AWSALBCORS, CSRF-TOKEN-dev.local.commure.com
   * */
  parseSetCookieArray = (setCookie: string | null): string | undefined => {
    return setCookie
      ?.split(/;|,/)
      ?.filter(
        str =>
          str.startsWith("AWSALB") ||
          str.includes("AWSALBCORS") ||
          str.includes("CSRF-TOKEN-dev.local.commure")
      )
      .join(";");
  };

  clearAuthTokens() {
    this.openChannelAccessToken = undefined;
    this.openChannelCsrfToken = undefined;
    StoreManager.deleteFromElectronStore(StoreKey.OPEN_CHANNEL_CREDENTIALS);
  }

  async authenticateOpenChannel(
    idToken: string | null | undefined,
    accessToken: string | null | undefined
  ) {
    const csrfToken = await this.csrfToken;
    if (!csrfToken) {
      throw new Error("Missing CSRF token from OpenChannel");
    }
    if (!idToken || !accessToken) {
      throw new Error("Missing token information from Google");
    }
    const body = JSON.stringify({
      idToken,
      accessToken
    });
    try {
      const response = await fetch(EXTERNAL_AUTH_ENDPOINT, {
        method: "POST",
        body,
        headers: {
          Origin: OPENCHANNEL_SITE,
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken.token
        }
      });
      const responseData = await response.json();

      this.openChannelAccessToken = responseData.accessToken;
      if (this.openChannelAccessToken) {
        StoreManager.setElectronStoreValue(StoreKey.OPEN_CHANNEL_CREDENTIALS, {
          accessToken: this.openChannelAccessToken,
          userID: await this.getOpenChannelUserID(),
          csrfToken: await this.csrfToken
        });
      }
    } catch (error) {
      console.error(error);
    }
  }

  async updateOpenChannelUser(updateData: OpenChannelUserObject) {
    const csrfToken = await this.csrfToken;
    if (csrfToken && (!csrfToken.token || !csrfToken.cookie)) {
      throw new Error("Trying to update user without a csrfToken object");
    }
    if (!this.openChannelAccessToken) {
      throw new Error("Missing Access token from OpenChannel");
    }
    const uniqueDeviceId = StoreManager.getElectronStoreValue(
      StoreKey.UNIQUE_DEVICE_ID
    );
    const dataToUpdate = {
      ...updateData,
      customData: {
        ...updateData?.customData,
        uniqueDeviceId
      }
    }
    try {
      await fetch(USER_ACCOUNT_ENDPOINT, {
        method: "PATCH",
        body: JSON.stringify(dataToUpdate),
        headers: {
          Origin: OPENCHANNEL_SITE,
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken.token,
          Authorization: `Bearer ${this.openChannelAccessToken}`,
          Cookie: csrfToken.cookie
        }
      });
    } catch (error) {
      console.error(error);
    }
  }

  async getOpenChannelUserID() {
    if (!this.openChannelAccessToken) {
      throw new Error("Missing Access token from OpenChannel");
    }
    try {
      const response = await fetch(USER_ACCOUNT_ENDPOINT, {
        method: "GET",
        headers: {
          Origin: OPENCHANNEL_SITE,
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.openChannelAccessToken}`
        }
      });
      const responseData = await response.json();
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return responseData.userId;
    } catch (error) {
      console.error(error);
    }
  }

  private getOpenChannelCSRF = async () => {
    const response = await fetch(CSRF_TOKEN_ENDPOINT, {
      method: "GET",
      headers: { Origin: OPENCHANNEL_SITE }
    });
    if (response.status !== HTTP_OK) {
      throw new Error("An error occurred fetching openChannel CSRF tokens");
    }
    if (typeof response.headers === "object") {
      const cookiesToStore = this.parseSetCookieArray(
        response.headers.get("set-cookie")
      );
      const token = response.headers.get("x-csrf-token");
      if (token === null || cookiesToStore === undefined) {
        throw new Error(
          "OpenChannelCSRF fetch did not return the expected token"
        );
      }
      return {
        token,
        cookie: cookiesToStore
      };
    } else {
      throw new Error(
        "The CSRF request did not return expected header structure"
      );
    }
  };
}

export const openChannelManager = new OpenChannelManager();
