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
  [key: string]: object | boolean | string;
};
