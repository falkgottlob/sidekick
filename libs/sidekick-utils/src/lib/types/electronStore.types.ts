import { OpenChannelCredentials } from "@commure/sidekick-utils";

import {
  OpenChannelApps,
  OpenChannelUserObject,
  StoredDevelopers
} from "./openChannelTypes";
import { SidekickLocalApp, StoredAppObject } from "./types";

export enum StoreKey {
  AUTHENTICATED_WITH_GOOGLE = "authenticatedWithGoogle",
  AUTHENTICATED_WITH_OPEN_CHANNEL = "authenticatedWithOpenChannel",
  DEVELOPER_INFO = "developerInfo",
  INACTIVE_TIME = "inactiveTime",
  INSTALLED_APPS = "installedApps",
  INSTALL_LOCATIONS = "installLocations",
  IS_OFFLINE = "isOffline",
  LOCAL_APPS = "localApps",
  NEW_APP_LOADING = "newAppLoading",
  OPEN_CHANNEL_CREDENTIALS = "openChannelCredentials",
  OPEN_CHANNEL_USER_INFO = "openChannelUserInfo",
  TOKEN_EXPIRY = "tokenExpiry",
  UNIQUE_DEVICE_ID = "uniqueDeviceID",
  TERMS_STATUS = "userTermsStatus",
  EXEC_OFFLINE_ACTION = "execOfflineAction"
}

export type ElectronStore = {
  [StoreKey.UNIQUE_DEVICE_ID]?: string;
  [StoreKey.TOKEN_EXPIRY]?: string;
  [StoreKey.OPEN_CHANNEL_CREDENTIALS]?: OpenChannelCredentials;
  [StoreKey.INACTIVE_TIME]?: string;
  [StoreKey.DEVELOPER_INFO]?: StoredDevelopers;
  [StoreKey.INSTALLED_APPS]?: OpenChannelApps[];
  [StoreKey.INSTALL_LOCATIONS]?: StoredAppObject;
  [StoreKey.AUTHENTICATED_WITH_GOOGLE]?: boolean;
  [StoreKey.AUTHENTICATED_WITH_OPEN_CHANNEL]?: boolean;
  [StoreKey.INSTALLED_APPS]?: OpenChannelApps[];
  [StoreKey.INSTALL_LOCATIONS]?: StoredAppObject;
  [StoreKey.IS_OFFLINE]?: boolean;
  [StoreKey.LOCAL_APPS]?: SidekickLocalApp[];
  [StoreKey.NEW_APP_LOADING]?: string;
  [StoreKey.OPEN_CHANNEL_USER_INFO]?: OpenChannelUserObject;
  [StoreKey.TERMS_STATUS]?: { shouldUpdate: boolean; sha: string | undefined };
  [StoreKey.EXEC_OFFLINE_ACTION]?: boolean;
};
