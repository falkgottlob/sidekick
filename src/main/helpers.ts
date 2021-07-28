import { ERROR_SCREEN_SIZE_UNDEFINED, SIDECAR_WIDTH } from "./constants";

export function getSidecarBounds(
  screen: Electron.Size | undefined
): Electron.Rectangle {
  if (screen) {
    return {
      width: SIDECAR_WIDTH,
      height: screen.height,
      x: screen.width - SIDECAR_WIDTH,
      y: 0
    };
  } else {
    throw Error(ERROR_SCREEN_SIZE_UNDEFINED);
  }
}

export function getSidecarExtendedBounds(
  screen: Electron.Size | undefined
): Electron.Rectangle {
  if (screen) {
    return {
      width: screen.width,
      height: screen.height,
      x: 0,
      y: 0
    };
  } else {
    throw Error(ERROR_SCREEN_SIZE_UNDEFINED);
  }
}

export function getAppViewBounds(
  screen: Electron.Size | undefined
): Electron.Rectangle {
  if (screen) {
    return {
      width: screen.width - SIDECAR_WIDTH,
      height: screen.height,
      x: SIDECAR_WIDTH,
      y: 0
    };
  } else {
    throw Error(ERROR_SCREEN_SIZE_UNDEFINED);
  }
}
