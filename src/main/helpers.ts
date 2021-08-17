import { Size, Rectangle } from "electron";
import {
  DEFAULT_INACTIVE_LOGOUT_SECONDS,
  SIDECAR_WIDTH,
  TITLEBAR_HEIGHT
} from "./constants";

export function shouldForceLogout(inactiveTime: string): boolean {
  const inactiveDateTime = new Date(inactiveTime);
  const currentDateTime = new Date();
  // @ts-ignore: The left-hand side of an arithmetic operation must be of type 'any', 'number', 'bigint' or an enum type.
  const timeElapsedSinceLastMovement = currentDateTime - inactiveDateTime;
  return timeElapsedSinceLastMovement >= 1000 * DEFAULT_INACTIVE_LOGOUT_SECONDS;
}

export function shouldRefreshTokens(tokenExpiry: string): boolean {
  const currentDateMs = new Date().getTime();
  const tokenExpiryMs = new Date(tokenExpiry).getTime();
  return currentDateMs >= tokenExpiryMs;
}

export function getSidecarBounds(screen: Size): Rectangle {
  return {
    width: SIDECAR_WIDTH,
    height: screen.height,
    x: screen.width - SIDECAR_WIDTH,
    y: 0
  };
}

export function getSidecarExtendedBounds(screen: Size): Rectangle {
  return {
    width: screen.width,
    height: screen.height,
    x: 0,
    y: 0
  };
}

export function getAppViewBounds(screen: Size): Rectangle {
  return {
    width: screen.width - SIDECAR_WIDTH,
    height: screen.height,
    x: 0,
    y: 0
  };
}

export function getBrowserViewBounds(screen: Size): Rectangle {
  return {
    x: 0,
    y: TITLEBAR_HEIGHT,
    width: SIDECAR_WIDTH,
    height: screen.height
  };
}

export function getClosedSidecarBounds(screen: Size): Rectangle {
  return {
    x: screen.width - 1,
    y: 0,
    height: screen.height,
    width: 1
  };
}

export function getAppStoreBounds(screen: Size): Rectangle {
  return {
    x: 0,
    y: 0,
    width: screen.width - SIDECAR_WIDTH,
    height: screen.height
  };
}
