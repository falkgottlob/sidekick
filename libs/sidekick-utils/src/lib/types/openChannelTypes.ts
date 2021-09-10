export type OpenChannelCSRFItems = {
  token: string;
  cookie: string;
};
export type OpenChannelCredentials = {
  accessToken: string;
  csrfToken: string;
};

export interface UpdateOpenChannelUser
  extends Omit<OpenChannelUserObject, "customData" | "created"> {
  deviceId?: string;
}

export interface OpenChannelUserObject {
  name?: string;
  email?: string;
  userAccountId?: string;
  userId?: string;
  created?: number;
  permissions?: string[];
  roles?: string[];
  type?: string;
  customData?: UserObjectCustomData;
}

interface UserObjectCustomData {
  developerTosAgreements: DeveloperTosAgreements[];
}

interface DeveloperTosAgreements {
  deviceId: string;
  timestamp: number;
}
