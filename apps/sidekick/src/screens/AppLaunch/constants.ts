export const ERROR_FOLDER = "Please select a valid folder";
export const PROJECT_ERROR =
  "It looks like some file(s) may be missing. Please check that the package.json, vite.config.ts, and sidekick.json files exist.";
export const INSTALL_DEPS_ERROR =
  "Please install the project dependencies using 'yarn install'";
export const PORT_ERROR =
  "A valid port was not found, please serve the app in a valid localhost port";
export const SIDEKICK_FILE_PARSE_ERROR =
  "Error reading sidekick.json, please fix the errors on this file";
export const LOCAL_HOST_PORT_REGEX = /(?<=http:\/\/localhost:)(\d+)/;
export const BROWSER_VIEW_DEV_BOUNDARIES = {
  x: 16,
  y: 150,
  width: window.outerWidth - 32,
  height: window.innerHeight - 180
};
export const BROWSER_VIEW_AUTO_RESIZE = { width: false, height: true };
