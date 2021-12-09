export enum UserRole {
  CLINICIAN = "clinician",
  DEVELOPER = "developer"
}

export interface OpenChannelCsrfItems {
  token: string;
  cookie: string;
}
export type OpenChannelCredentials = {
  userId: string;
  accessToken: string;
  csrfToken: {
    token: string;
    cookie: string;
  };
};

export interface UpdateOpenChannelUser
  extends Omit<OpenChannelUserObject, "customData" | "created"> {
  deviceId?: string;
  sidekickRole?: UserRole;
  // TODO: PLAT2-7752 store data on a per device basis
  acceptedDeveloperTos?: boolean;
  legalAgreementSha?: string;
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
  developerTosAgreements?: DeveloperTosAgreements[];
  sidekickRole?: UserRole;
  // TODO: PLAT2-7752 store data on a per device basis
  acceptedDeveloperTos?: boolean;
  legalAgreementSha?: string;
}

export interface DeveloperTosAgreements {
  deviceId: string;
  timestamp: number;
}

interface OpenChannelAppModel {
  type: string;
  price: number;
  trial: number;
  license: string;
  modelId: string;
  currency: string;
  commission?: number;
  feePayer?: string;
  billingPeriod?: string | "daily" | "weekly" | "monthly" | "annually";
}

interface OpenChannelRestrictResponse {
  own: {
    country: string[];
  };
  view: {
    country: string[];
  };
}
type OpenChannelAppStatus =
  | string
  | "pending"
  | "inReview"
  | "inDevelopment"
  | "approved"
  | "suspended"
  | "rejected";

interface OpenChannelAppStatusResponse {
  value: OpenChannelAppStatus;
  lastUpdated: number;
  modifiedBy: string;
  reason: string;
}

interface OpenChannelOwnership {
  appId: string;
  date: number;
  developerId: string;
  ownershipId: string;
  ownershipStatus: string;
  ownershipType: string;
  productKey: string;
}

interface OpenChannelAppCustomData {
  summary?: string;
  icon?: string;
  description?: string;
  categories: string[];
  "other-categories"?: string[];
  bundle: string;
}
export interface OpenChannelApps {
  appId: string;
  customData: OpenChannelAppCustomData;
  lastUpdated: Date | number;
  version: number;
  name: string;
  safeName: string[];
  developerId: string;
  model: OpenChannelAppModel[];
  access?: string[];
  restrict?: OpenChannelRestrictResponse;
  allow?: OpenChannelRestrictResponse;
  ownership: OpenChannelOwnership;
  submittedDate: Date | number;
  created: Date | number;
  rating: number;
  reviewCount: number;
  status: OpenChannelAppStatusResponse;
  isLive: boolean;
  type?: string;
}

export interface OpenChannelAppResponse {
  count: number;
  pages: number;
  pageNumber: number;
  list: OpenChannelApps[];
}

export interface OpenChannelDeveloper {
  developerId: string;
  accountCount?: number;
  appCount?: number;
  created: number;
  customData?: unknown;
  name?: string;
  type?: string;
}

export interface StoredDevelopers {
  [developerId: string]: OpenChannelDeveloper;
}

export interface UninstallResponse {
  appId: string;
  date: number;
  developerId: string;
  status: number;
  model?: {
    type: string;
    price: number;
    trial: number;
    currency: string;
    modelId: string;
  };
  ownershipId: string;
  ownershipStatus: string;
  ownershipType: string;
  productKey: string;
  trialType?: string;
  type?: string;
  uninstallDate: number;
  userId: string;
}
