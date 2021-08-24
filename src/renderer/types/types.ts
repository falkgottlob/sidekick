export type SvgProps = {
  fill?: string;
  className?: string;
};
export type DisplayUserInfo = {
  userName: string;
  userEmail: string;
  googleUserId?: string;
};

export interface SidekickLocalApp {
  id: string;
  name: string;
  description: string;
  path: string[];
  version: string;
}

export type ElectronStore = {
  [key: string]:
    | Record<string, unknown>
    | boolean
    | string
    | SidekickLocalApp[];
  userInfo: DisplayUserInfo;
  isAuthenticated: boolean;
  localApps: SidekickLocalApp[];
};

export type ElectronStoreValue =
  | Record<string, unknown>
  | boolean
  | string
  | SidekickLocalApp[];
export interface SidekickJSONFile {
  name: string;
  author: string;
  version: string;
  icon?: string;
}

export interface AppInfo extends SidekickJSONFile {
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
