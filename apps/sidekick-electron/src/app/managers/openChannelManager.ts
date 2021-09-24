import {
  CSRF_TOKEN_ENDPOINT,
  EXTERNAL_AUTH_ENDPOINT,
  OPEN_CHANNEL_SITE,
  OpenChannelCsrfItems,
  OpenChannelUserObject,
  OpenChannelAppResponse,
  OpenChannelApps,
  StoreKey,
  UpdateOpenChannelUser,
  USER_ACCOUNT_ENDPOINT,
  GET_APPS_ENDPOINT
} from "@commure/sidekick-utils";
import fetch from "node-fetch";

import { HTTP_OK } from "../utils";
import { StoreManager } from "./storeManager";

class OpenChannelManager {
  public openChannelAccessToken?: string;
  private openChannelCsrfToken?: OpenChannelCsrfItems;
  static readonly primaryData = [
    "name",
    "email",
    "userAccountId",
    "userId",
    "permissions",
    "roles",
    "type"
  ];

  get user(): Promise<OpenChannelUserObject> {
    if (this.getUserFromStore()) {
      return Promise.resolve(this.getUserFromStore());
    }
    return this.getUser();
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
    StoreManager.deleteFromReactStore(StoreKey.OPEN_CHANNEL_USER_INFO);
  }

  async authenticateOpenChannel(
    idToken: string | null | undefined,
    accessToken: string | null | undefined
  ) {
    const csrfToken = await this.getOpenChannelCsrf();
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
          Origin: OPEN_CHANNEL_SITE,
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken.token
        }
      });
      const responseData = await response.json();

      this.openChannelAccessToken = responseData.accessToken;
      this.saveUserToStore(await this.getUser());

      if (this.openChannelAccessToken) {
        StoreManager.setElectronStoreValue(StoreKey.OPEN_CHANNEL_CREDENTIALS, {
          accessToken: this.openChannelAccessToken,
          userID: this.getUserFromStore()?.userId,
          csrfToken: await this.getOpenChannelCsrf()
        });
      }
    } catch (error) {
      console.error(error);
    }
  }

  async updateOpenChannelUser(updateData: UpdateOpenChannelUser) {
    let userToUpdate: OpenChannelUserObject = this.getUserFromStore();
    const csrfToken = await this.getOpenChannelCsrf();
    if (csrfToken && (!csrfToken.token || !csrfToken.cookie)) {
      throw new Error("Trying to update user without a csrfToken object");
    }
    if (!this.openChannelAccessToken) {
      throw new Error("Missing Access token from OpenChannel");
    }

    userToUpdate = this.updatePrimaryData(userToUpdate, updateData);
    userToUpdate = this.updateCustomData(userToUpdate, updateData);
    userToUpdate = this.updateDeviceId(userToUpdate, updateData.deviceId);

    try {
      const response = await fetch(USER_ACCOUNT_ENDPOINT, {
        method: "PATCH",
        body: JSON.stringify(userToUpdate),
        headers: {
          Origin: OPEN_CHANNEL_SITE,
          "Content-Type": "application/json",
          "X-CSRF-TOKEN": csrfToken.token,
          Authorization: `Bearer ${this.openChannelAccessToken}`,
          Cookie: csrfToken.cookie
        }
      });
      this.saveUserToStore(await response.json());
    } catch (error) {
      console.error(error);
    }
  }

  private async getUser(): Promise<OpenChannelUserObject> {
    if (!this.openChannelAccessToken) {
      throw new Error("Missing Access token from OpenChannel");
    }
    const csrfToken = await this.getOpenChannelCsrf();
    const response = await fetch(USER_ACCOUNT_ENDPOINT, {
      method: "GET",
      headers: {
        Origin: OPEN_CHANNEL_SITE,
        "Content-Type": "application/json",
        "X-CSRF-TOKEN": csrfToken.token,
        Authorization: `Bearer ${this.openChannelAccessToken}`,
        Cookie: csrfToken.cookie
      }
    });
    const user = await response.json();
    this.saveUserToStore(user);
    return user;
  }

  private getUserFromStore(): OpenChannelUserObject {
    return StoreManager.getReactStoreValue(
      StoreKey.OPEN_CHANNEL_USER_INFO
    ) as OpenChannelUserObject;
  }

  private saveUserToStore(user: OpenChannelUserObject) {
    StoreManager.setReactStoreValue(StoreKey.OPEN_CHANNEL_USER_INFO, user);
  }

  private async getOpenChannelCsrf(): Promise<OpenChannelCsrfItems> {
    if (this.openChannelCsrfToken) {
      return Promise.resolve(this.openChannelCsrfToken);
    }

    const response = await fetch(CSRF_TOKEN_ENDPOINT, {
      method: "GET",
      headers: { Origin: OPEN_CHANNEL_SITE }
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
      this.openChannelCsrfToken = {
        token,
        cookie: cookiesToStore
      };
      return this.openChannelCsrfToken;
    } else {
      throw new Error(
        "The CSRF request did not return expected header structure"
      );
    }
  }

  private updatePrimaryData(
    userToUpdate: OpenChannelUserObject,
    updateData: UpdateOpenChannelUser
  ): OpenChannelUserObject {
    const newUser = { ...userToUpdate };
    Object.keys(updateData).forEach(key => {
      if (OpenChannelManager.primaryData.includes(key)) {
        newUser[key] = updateData[key];
      }
    });
    return newUser;
  }

  private updateCustomData(
    userToUpdate: OpenChannelUserObject,
    updateData: UpdateOpenChannelUser
  ): OpenChannelUserObject {
    const newUser = { ...userToUpdate };
    const customData = { ...newUser.customData };
    Object.keys(updateData).forEach(key => {
      if (!OpenChannelManager.primaryData.includes(key) && key !== "deviceId") {
        customData[key] = updateData[key];
      }
    });
    newUser.customData = customData;
    return newUser;
  }

  private updateDeviceId(
    userToUpdate: OpenChannelUserObject,
    deviceId: string
  ): OpenChannelUserObject {
    const newUser = { ...userToUpdate };
    const customData = {
      ...newUser.customData,
      ...(!newUser?.customData?.developerTosAgreements && {
        developerTosAgreements: []
      })
    };
    if (
      customData.developerTosAgreements.some(info => info.deviceId === deviceId)
    ) {
      return newUser;
    }
    customData.developerTosAgreements.push({
      deviceId,
      timestamp: Date.now()
    });
    newUser.customData = customData;
    return newUser;
  }

  async getInstalledApps(): OpenChannelApps[] {
    if (!this.openChannelAccessToken || !this.openChannelCsrfToken) {
      return [];
    }
    const response = await fetch(GET_APPS_ENDPOINT, {
      method: "GET",
      headers: {
        Origin: OPEN_CHANNEL_SITE,
        "Content-Type": "application/json",
        "X-CSRF-TOKEN": this.openChannelCsrfToken.token,
        Authorization: `Bearer ${this.openChannelAccessToken}`,
        Cookie: this.openChannelCsrfToken.cookie,
        isOwner: true
      }
    });
    const ownedApps: OpenChannelAppResponse = await response.json();
    return ownedApps?.list || [];
  }
}

export const openChannelManager = new OpenChannelManager();
