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

export const APP_TRANSITION = { duration: 0.5, ease: [0.6, 0.01, -0.05, 0.9] };
