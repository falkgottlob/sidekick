/*
 * IMPORTANT
 * This file replaces `environment.ts` when the app is built for production.
 * (see `fileReplacements` in `workspace.json`)
 * This file should include empty strings to be replaced by the `updateEnvVars` nx task for production builds.
 * Make sure to change `environment.ts` as needed when updating this file.
 */

export const environment = {
  production: true,

  /*
   * Warning!
   * These properties are automatically replaced by the updateEnvVars task when building in production.
   * When adding an environment variable, update the `updateEnvVars` task as well.
   */
  version: "1.0.0",
  googleClientId: "undefined",
  googleClientSecret: "undefined",
  sumoLogUrl: "undefined",
  cloudsmithEntitlementToken: "undefined"
  // End automatically generated properties
};
