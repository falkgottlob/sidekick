// TODO: insert your update server url here

import { WebPreferences } from "electron";

export const RENDERER_APP_PORT = 4200;
export const APP_STORE_PORT = 4201;
export const RENDERER_APP_NAME = "sidekick";
export const APP_STORE_NAME = "marketplace";
export const UPDATE_SERVER_URL = "https://deployment-server-url.com";
// Sidecar main measurements
export const SIDECAR_WIDTH = 360;
export const TITLE_BAR_HEIGHT = 48;

export const SIDECAR_LOCAL_URL = `http://localhost:${RENDERER_APP_PORT}`;
export const APP_URL = "http://localhost:3000";
export const APP_STORE_URL = `http://localhost:${APP_STORE_PORT}`;
export const SIDEKICK_UPDATE_URL = "http://127.0.0.1:8080/update/update.json";
export const GOOGLE_PEOPLE_API_URL =
  "https://people.googleapis.com/v1/people/me?personFields=names,emailAddresses";

export const SIDECAR_BACKGROUND_COLOR = "#436AF4";

export const DEFAULT_WEB_PREFERENCES: WebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true
};

export const DEFAULT_INACTIVE_LOGOUT_SECONDS = 30 * 60;

// http request responses
export const HTTP_OK = 200;

// openChannel endpoints
export const OPENCHANNEL_SITE = "https://dev.local.commure.com";
export const EXTERNAL_AUTH_ENDPOINT =
  "https://client-api.openchannel.io/auth/external/token";
export const USER_ACCOUNT_ENDPOINT =
  "https://client-api.openchannel.io/v2/userAccounts/this";
export const CSRF_TOKEN_ENDPOINT =
  "https://client-api.openchannel.io/auth/csrf";
