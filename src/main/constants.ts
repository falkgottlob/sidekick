import { WebPreferences } from "electron";
// Sidecar main measurements
export const SIDECAR_WIDTH = 360;
export const TITLEBAR_HEIGHT = 48;

export const SIDECAR_URL = "http://localhost:9000";
export const APP_URL = "http://localhost:3000";
export const GOOGLE_PEOPLE_API_URL =
  "https://people.googleapis.com/v1/people/me?personFields=names,emailAddresses";

export const SIDECAR_BACKGROUND_COLOR = "#436AF4";

export const DEFAULT_WEB_PREFERENCES: WebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true
};
