import { WebPreferences } from "electron";
// Sidecar width/height in px
export const SIDECAR_WIDTH = 360;
export const SIDECAR_HEIGHT = 800;
export const TITLEBAR_HEIGHT = 48;

export const SIDECAR_URL = "http://localhost:9000";
export const APP_URL = "http://localhost:3000";

export const DEFAULT_WEB_PREFERENCES: WebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true
};
