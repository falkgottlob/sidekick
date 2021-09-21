// TODO: implement a working feature flag with electron: PLAT2-8272

/**
 * Returns the state of isDevBypassLoginFeatureFlag flag
 * When true a sidekick developer can persist login credentials past app quit.
 * Each developer will need to login once and anytime there is a force logout due to access token expiry.
 * This will allow developers to restart the app multiple times without having to login each time.
 *
 * @returns {Bool}
 */
export const isDevBypassLoginFeatureFlag = false;
