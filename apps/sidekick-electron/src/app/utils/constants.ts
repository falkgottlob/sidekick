export const RENDERER_APP_PORT = 4200;
export const RENDERER_APP_NAME = 'sidekick';
export const ELECTRON_APP_NAME = 'sidekick-electron';
export const UPDATE_SERVER_URL = 'https://deployment-server-url.com'; // TODO: insert your update server url here


import { WebPreferences } from "electron";
// Sidecar main measurements
export const SIDECAR_WIDTH = 360;
export const TITLEBAR_HEIGHT = 48;

export const SIDECAR_LOCAL_URL = `http://localhost:${RENDERER_APP_PORT}`;
export const APP_URL = "http://localhost:3000";
export const APP_STORE_URL = "https://example.org/";
export const SIDEKICK_UPDATE_URL = "http://127.0.0.1:8080/update/update.json";
export const GOOGLE_PEOPLE_API_URL =
  "https://people.googleapis.com/v1/people/me?personFields=names,emailAddresses";

export const SIDECAR_BACKGROUND_COLOR = "#436AF4";

export const DEFAULT_WEB_PREFERENCES: WebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true
};

export const SIDEKICK_DEV_USERINFO = {
  userName: "developer",
  userEmail: "sidekickTeamEmail"
};
export const DEFAULT_INACTIVE_LOGOUT_SECONDS = 30 * 60;

// http request responses
export const HTTP_OK = 200;
