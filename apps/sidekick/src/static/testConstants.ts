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
