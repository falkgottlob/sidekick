import { OpenChannelUserObject, UserRole } from "./openChannelTypes";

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

export interface SidekickInstalledApp {
  id: string;
  name: string;
  category: string;
  icons?: string;
}

export type ElectronStore = {
  [key: string]: StoreValue;
  reactStore: ReactStore;
};

export type ReactStore = {
  [key: string]: StoreValue;
  userInfo: DisplayUserInfo;
  isAuthenticated: boolean;
  localApps: SidekickLocalApp[];
  openChannelUserInfo?: OpenChannelUserObject;
  userRole?: UserRole;
};

export type StoreValue =
  | Record<string, unknown>
  | Date
  | boolean
  | string
  | SidekickLocalApp[]
  | OpenChannelUserObject
  | UserRole
  | undefined;

export interface SidekickJsonFile {
  name: string;
  author: string;
  version: string;
  icon?: string;
}

export interface AppInfo extends SidekickJsonFile {
  createdOn?: string;
}

export interface EventToApp {
  type: string;
  payload?: unknown;
}

export enum AppStatus {
  DRAFT = "Draft",
  PENDING = "Pending",
  APPROVED = "Approved",
  SUSPENDED = "Suspended",
  REJECTED = "Rejected"
}

export enum Actions {
  APP_INSTALLED = "appInstalled"
}
