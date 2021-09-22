import path from "path";

import { Tray } from "electron";

// We need to store tray in a scope that won't be dropped
// This is related to garbage collection
// See: https://www.electronjs.org/docs/faq#my-apps-tray-disappeared-after-a-few-minutes
let tray: Tray;

export const registerTray = (onClick: () => void) => {
  tray ??= new Tray(path.resolve(__dirname, "assets/tray.png"));
  tray.on("click", onClick);
};

export const destroyTray = () => {
  tray?.destroy();
  tray = undefined;
};
