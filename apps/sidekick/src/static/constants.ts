export const ANSI_CODES_REGEX =
  // eslint-disable-next-line no-control-regex
  /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g;

// TERMS AND CONDITIONS
export const TERMS_AND_CONDITIONS_URL =
  "https://developer.commure.com/docs/legal/terms-of-use/";
export const TERMS_AND_CONDITION_TEXT = "Terms and Conditions";

// TERMS AGREEMENT
export const DEVELOPER_AGREEMENT_TEXT = "Join as a Developer";
export const AGREE_TO_TERMS = "Accept and Continue";

// PRIVACY POLICY
export const PRIVACY_POLICY_URL =
  "https://developer.commure.com/docs/legal/privacy-policy/";
export const PRIVACY_POLICY_TEXT = "Privacy Policy";

// SIDEKICK VERSION DETAILS
export const SIDEKICK_VERSION = "DEV-VERSION"; // Sidekick version replace during build

// HELP AND SUPPORT
export const HELP_AND_SUPPORT_TEXT = "Help and Support";
export const SUPPORT_EMAIL_TEXT = "support@commure.com";

export const DEFAULT_UNAUTHENTICATED_STORE = {
  authenticatedWithGoogle: false,
  installLocations: {},
  installedApps: [],
  localApps: [],
  authenticatedWithOpenChannel: false,
  updateUserTerms: {
    shouldUpdate: false,
    sha: ""
  },
  execOfflineAction: false
};
