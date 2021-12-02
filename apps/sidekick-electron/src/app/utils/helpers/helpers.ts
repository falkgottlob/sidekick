import { isDevBypassLoginFeatureFlag, StoreKey } from "@commure/sidekick-utils";
import { Rectangle } from "electron";
import jwtTokenDecode from "jwt-decode";

import { App } from "../../app";
import { storeManager } from "../../managers";
import {
  APP_BROWSER_VIEW_BOUNDARIES,
  DEFAULT_INACTIVE_LOGOUT_SECONDS,
  SIDECAR_WIDTH,
  TITLE_BAR_HEIGHT
} from "../constants";

export function shouldForceLogout(inactiveTime: string): boolean {
  const inactiveDateTime = new Date(inactiveTime).getTime();
  const currentDateTime = new Date().getTime();
  const timeElapsedSinceLastMovement = currentDateTime - inactiveDateTime;
  return timeElapsedSinceLastMovement >= 1000 * DEFAULT_INACTIVE_LOGOUT_SECONDS;
}

export function isTokenExpired(tokenExpiry: string | number): boolean {
  const currentDateMs = new Date().getTime();
  const tokenExpiryMs = new Date(tokenExpiry).getTime();
  return currentDateMs >= tokenExpiryMs;
}

export function getSidecarBounds(workArea: Rectangle): Rectangle {
  return {
    width: SIDECAR_WIDTH,
    height: workArea.height,
    x: workArea.width - SIDECAR_WIDTH + workArea.x,
    y: workArea.y
  };
}

export function getSidecarExtendedBounds(workArea: Rectangle): Rectangle {
  return { ...workArea };
}

export function getAppViewBounds(workArea: Rectangle): Rectangle {
  return {
    x: APP_BROWSER_VIEW_BOUNDARIES.x,
    y: APP_BROWSER_VIEW_BOUNDARIES.y,
    width: SIDECAR_WIDTH - APP_BROWSER_VIEW_BOUNDARIES.horizontalMargin,
    height: workArea.height - APP_BROWSER_VIEW_BOUNDARIES.verticalMargin
  };
}

export function getAuthViewBounds(workArea: Rectangle): Rectangle {
  return {
    x: 0,
    y: TITLE_BAR_HEIGHT,
    width: SIDECAR_WIDTH,
    height: workArea.height
  };
}

export function getAppStoreBounds(workArea: Rectangle): Rectangle {
  return {
    ...workArea,
    width: workArea.width - SIDECAR_WIDTH,
    height: workArea.height
  };
}

export const anAuthenticatedDeveloper = () => {
  // if token_expiry exist from previous authentication, return true if feature flag enabled and in development mode
  if (storeManager.get(StoreKey.TOKEN_EXPIRY)) {
    return isDevBypassLoginFeatureFlag && App.isDevelopmentMode();
  } else {
    return false;
  }
};

export function getTokenExpiryDate(accessToken: string): number {
  const { exp } = jwtTokenDecode<{ exp: number }>(accessToken);
  return exp * 1000;
}

export function shouldRefreshTokens(): boolean {
  const tokenExpiry = storeManager.get(StoreKey.TOKEN_EXPIRY);
  const googleTokenExpired =
    tokenExpiry &&
    storeManager.get(StoreKey.AUTHENTICATED_WITH_GOOGLE) &&
    isTokenExpired(tokenExpiry);

  const credentials = storeManager.get(StoreKey.OPEN_CHANNEL_CREDENTIALS);
  const expiryDate = credentials?.accessToken
    ? getTokenExpiryDate(credentials.accessToken)
    : null;
  const openChannelTokenExpired =
    expiryDate &&
    storeManager.get(StoreKey.AUTHENTICATED_WITH_OPEN_CHANNEL) &&
    isTokenExpired(expiryDate);

  return !!(googleTokenExpired || openChannelTokenExpired);
}
