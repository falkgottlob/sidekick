export type SvgProps = {
  fill?: string;
  className?: string;
};
export type DisplayUserInfo = {
  userName: string;
  userEmail: string;
  googleUserId?: string;
};

export type ElectronStore = {
  [key: string]: Record<string, unknown> | boolean | string;
  userInfo: DisplayUserInfo;
  isAuthenticated: boolean;
};

export type ElectronStoreValue = Record<string, unknown> | boolean | string;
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
