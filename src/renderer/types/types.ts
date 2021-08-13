export type SvgProps = {
  fill?: string;
  className?: string;
};
export type DisplayUserInfo = {
  userName: string;
  userEmail: string;
};

export interface SidekickJSONFile {
  name: string;
  author: string;
  version: string;
  icon?: string;
}

export interface AppInfo extends SidekickJSONFile {
  createdOn?: string;
}
