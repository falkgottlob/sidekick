import { Size, Rectangle } from "electron";
import { SIDECAR_WIDTH, TITLEBAR_HEIGHT } from "./constants";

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
    x: SIDECAR_WIDTH,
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
