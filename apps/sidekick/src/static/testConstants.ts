import { UninstallResponse } from "@commure/sidekick-utils";

export const DEFAULT_UNAUTHENTICATED_STORE = {
  authenticatedWithGoogle: false,
  installLocations: {},
  installedApps: [],
  localApps: [],
  authenticatedWithOpenChannel: false,
  userTermsStatus: {
    shouldUpdate: false,
    sha: ""
  },
  execOfflineAction: false,
  isOffline: false
};
export const sampleApp = {
  appId: "1232323",
  name: "Testing App",
  customData: {
    categories: ["Productivity", "Development"],
    bundle: "testing-app.zip",
    "other-categories": ["New category", "Cool apps to download"]
  },
  lastUpdated: 11012020,
  version: 0.1,
  safeName: ["testing-app"],
  developerId: "654684651",
  model: [
    {
      type: "app",
      price: 3,
      trial: 3,
      license: "MIT",
      modelId: "9287y3982y394",
      currency: "dollar"
    }
  ],
  ownership: {
    appId: "1232323",
    date: 11012020,
    developerId: "654684651",
    ownershipId: "98546258",
    ownershipStatus: "active",
    ownershipType: "current",
    productKey: "65466841651"
  },
  submittedDate: 11012020,
  created: 11012020,
  rating: 5,
  reviewCount: 500,
  status: {
    value: "approved",
    lastUpdated: 11012020,
    modifiedBy: "Commure",
    reason: "go live"
  },
  isLive: true
};

export const uninstallResponse: UninstallResponse = {
  appId: "1232323",
  date: 1634762007015,
  developerId: "654684651",
  status: 200,
  model: {
    type: "free",
    price: 0,
    trial: 0,
    currency: "USD",
    modelId: "99383840"
  },
  ownershipId: "99991727",
  ownershipStatus: "uninstalled",
  ownershipType: "full",
  productKey: "123123-1231-1231-12311-12342",
  trialType: undefined,
  type: undefined,
  uninstallDate: 1637641426760,
  userId: "28288849"
};

export const developerInfo = {
  "654684651": {
    developerId: "654684651",
    accountCount: 0,
    appCount: 2,
    created: 1632252368421,
    customData: {},
    name: "Commure Inc.",
    type: "default"
  },
  "fuel-crm": {
    developerId: "fuel-crm",
    accountCount: 2,
    appCount: 2,
    created: 1620264847671,
    customData: {},
    name: "Fuel CRM"
  }
};
