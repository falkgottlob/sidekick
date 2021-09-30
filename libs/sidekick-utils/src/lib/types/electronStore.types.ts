import { OpenChannelCredentials } from "@commure/sidekick-utils";

import {
  OpenChannelApps,
  OpenChannelUserObject,
  UserRole
} from "./openChannelTypes";
import { DisplayUserInfo, SidekickLocalApp, StoredAppObject } from "./types";

export enum StoreKey {
  INACTIVE_TIME = "inactiveTime",
  INSTALLED_APPS = "installedApps",
  INSTALL_LOCATIONS = "installLocations",
  IS_AUTHENTICATED = "isAuthenticated",
  LOCAL_APPS = "localApps",
  OPEN_CHANNEL_CREDENTIALS = "openChannelCredentials",
  REACT_STORE = "reactStore",
  TOKEN_EXPIRY = "tokenExpiry",
  USER_INFO = "userInfo",
  USER_ROLE = "userRole",
  OPEN_CHANNEL_USER_INFO = "openChannelUserInfo",
  UNIQUE_DEVICE_ID = "uniqueDeviceID",
  ACCEPTED_DEV_TOC = "acceptedDevToc"
}

export type ElectronStore = {
  [StoreKey.REACT_STORE]: ReactStore;
  [StoreKey.UNIQUE_DEVICE_ID]: string;
  [StoreKey.TOKEN_EXPIRY]: string;
  [StoreKey.OPEN_CHANNEL_CREDENTIALS]: OpenChannelCredentials;
  [StoreKey.INACTIVE_TIME]: string;
};

export type ReactStore = {
  [StoreKey.ACCEPTED_DEV_TOC]?: boolean;
  [StoreKey.INSTALLED_APPS]: OpenChannelApps[];
  [StoreKey.INSTALL_LOCATIONS]: StoredAppObject;
  [StoreKey.IS_AUTHENTICATED]: boolean;
  [StoreKey.LOCAL_APPS]: SidekickLocalApp[];
  [StoreKey.OPEN_CHANNEL_USER_INFO]?: OpenChannelUserObject;
  [StoreKey.USER_INFO]: DisplayUserInfo;
  [StoreKey.USER_ROLE]?: UserRole;
};
