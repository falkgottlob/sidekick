import { WebPreferences } from "electron";
// Sidecar main measurements
export const SIDECAR_WIDTH = 360;
export const TITLE_BAR_HEIGHT = 48;

export const SIDECAR_URL = "http://localhost:9000";
export const APP_URL = "http://localhost:3000";
export const APP_STORE_URL = "https://example.org/";
export const SIDEKICK_UPDATE_URL = "http://127.0.0.1:8080/update/update.json";
export const GOOGLE_PEOPLE_API_URL =
  "https://people.googleapis.com/v1/people/me?personFields=names,emailAddresses";

export const SIDECAR_BACKGROUND_COLOR = "#436AF4";

export const TERMS_AND_CONDITIONS_URL =
  "https://developer.commure.com/docs/legal/terms-of-use/";
export const PRIVACY_POLICY_URL =
  "https://developer.commure.com/docs/legal/privacy-policy/";
export const SIDEKICK_VERSION = "DEV-VERSION"; // Sidekick version replace during build

export const DEFAULT_WEB_PREFERENCES: WebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true
};

export const SIDEKICK_DEV_USER_INFO = {
  userName: "developer",
  userEmail: "sidekickTeamEmail"
};
export const DEFAULT_INACTIVE_LOGOUT_SECONDS = 30 * 60;

// http request responses
export const HTTP_OK = 200;

// electron-store keys
export const INACTIVE_TIME = "inactiveTime";
export const IS_AUTHENTICATED = "isAuthenticated";
export const LOCAL_APPS = "localApps";
export const OPEN_CHANNEL_CREDENTIALS = "openChannelCredentials";
export const REACT_STORE = "reactStore";
export const TOKEN_EXPIRY = "tokenExpiry";
export const USER_INFO = "userInfo";
