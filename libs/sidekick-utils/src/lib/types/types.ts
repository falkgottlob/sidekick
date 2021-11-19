import { OpenChannelApps } from "./openChannelTypes";

export type SvgProps = {
  fill?: string;
  className?: string;
};
export type DisplayUserInfo = {
  userName: string;
  userEmail: string;
  userPhoto?: string;
};

export interface SidekickLocalApp {
  id: string;
  name: string;
  description: string;
  path: string[];
  version: string;
}

export interface SidekickJsonFile {
  name: string;
  author: string;
  version: string;
  icon?: string;
}

export interface AppInfo extends SidekickJsonFile {
  createdOn?: string;
}

export interface Location {
  pathname: string;
  state?: unknown;
}
/* export interface SidekickAppInfo {
  aboutApp?: (app: OpenChannelApps, location: Location) => void;
  app: OpenChannelApps;
} */
export interface EventToApp {
  type: string;
  payload?: unknown;
}

export enum AppRemovalType {
  DELETE = "Delete",
  UNINSTALL = "Uninstall"
}

export enum Popover {
  BOTTOM = "bottom",
  LEFT = "left"
}

export enum AppStatus {
  DRAFT = "Draft",
  PENDING = "Pending",
  APPROVED = "Approved",
  SUSPENDED = "Suspended",
  REJECTED = "Rejected"
}

export enum Actions {
  APP_INSTALLED = "appInstalled",
  NEW_APP_INSTALL = "newAppInstall"
}

export interface StoredAppObject {
  [appId: string]: {
    location: string;
    version: number;
  };
}

export interface ExpectedLocationState {
  path: string;
  appInfo: OpenChannelApps;
  position?: DOMRect;
}
