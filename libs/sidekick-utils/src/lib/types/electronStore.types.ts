import { OpenChannelCredentials } from "@commure/sidekick-utils";

import {
  OpenChannelApps,
  OpenChannelUserObject,
  StoredDevelopers
} from "./openChannelTypes";
import { DisplayUserInfo, SidekickLocalApp, StoredAppObject } from "./types";

export enum StoreKey {
  DEVELOPER_INFO = "developerInfo",
  INACTIVE_TIME = "inactiveTime",
  INSTALLED_APPS = "installedApps",
  INSTALL_LOCATIONS = "installLocations",
  AUTHENTICATED_WITH_GOOGLE = "authenticatedWithGoogle",
  AUTHENTICATED_WITH_OPEN_CHANNEL = "authenticatedWithOpenChannel",
  LOCAL_APPS = "localApps",
  NEW_APP_LOADING = "newAppLoading",
  OPEN_CHANNEL_CREDENTIALS = "openChannelCredentials",
  REACT_STORE = "reactStore",
  TOKEN_EXPIRY = "tokenExpiry",
  USER_INFO = "userInfo",
  OPEN_CHANNEL_USER_INFO = "openChannelUserInfo",
  UNIQUE_DEVICE_ID = "uniqueDeviceID"
}

export type ElectronStore = {
  [StoreKey.REACT_STORE]: ReactStore;
  [StoreKey.UNIQUE_DEVICE_ID]: string;
  [StoreKey.TOKEN_EXPIRY]: string;
  [StoreKey.OPEN_CHANNEL_CREDENTIALS]: OpenChannelCredentials;
  [StoreKey.INACTIVE_TIME]: string;
  [StoreKey.DEVELOPER_INFO]: StoredDevelopers;
};

export type ReactStore = {
  [StoreKey.INSTALLED_APPS]: OpenChannelApps[];
  [StoreKey.INSTALL_LOCATIONS]: StoredAppObject;
  [StoreKey.AUTHENTICATED_WITH_GOOGLE]: boolean;
  [StoreKey.AUTHENTICATED_WITH_OPEN_CHANNEL]?: boolean;
  [StoreKey.LOCAL_APPS]: SidekickLocalApp[];
  [StoreKey.OPEN_CHANNEL_USER_INFO]?: OpenChannelUserObject;
  [StoreKey.USER_INFO]: DisplayUserInfo;
  [StoreKey.NEW_APP_LOADING]?: string;
};
