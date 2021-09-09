export type OpenChannelCSRFItems = {
  token: string;
  cookie: string;
};
export type OpenChannelCredentials = {
  accessToken: string;
  csrfToken: string;
};

export interface OpenChannelUserObject {
  name?: string;
  email?: string;
  customData?: UserObjectCustomData;
}

interface UserObjectCustomData {
  uniqueDeviceId: string;
}
