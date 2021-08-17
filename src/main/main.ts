import {
  app,
  ipcMain,
  Notification,
  autoUpdater,
  shell,
  dialog
} from "electron";
import dotenv from "dotenv";
import { sumArray } from "bluejay";

import { WindowManager } from "./window-manager";
import { SidekickApplicationUpdater } from "./autoupdate";
import { SIDEKICK_UPDATE_URL } from "./constants";
import { registerTray } from "./tray";
import { DisplayUserInfo } from "@/renderer/types";
import { AppStoreWindowManager } from "./app-store-window-manager";

dotenv.config(); // Load environment variables at root

const windowManager = new WindowManager();
const appStoreWindowManager = new AppStoreWindowManager();

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);

const createWindow = (): void => {
  windowManager.initializeWindow();
};

const toggleWindowVisibility = () => {
  windowManager.toggleWindowVisibility();
};

app.on("ready", () => {
  createWindow();
  // Wait until app is ready making sure constant in App has been updated
  // And make sure it's not running in dev
  // If you get a code sign error on startup then autoUpdater is running and it is highly
  // advised that it does not run in development mode
  if (app.isPackaged) {
    new SidekickApplicationUpdater(SIDEKICK_UPDATE_URL, autoUpdater);
  }
  registerTray(toggleWindowVisibility);
});

app.on("window-all-closed", (event: Event) => {
  event.preventDefault();
});

app.on("activate", toggleWindowVisibility);

app.on("quit", () => {
  windowManager?.clearStore();
});

ipcMain.handle("getPlatform", () => Promise.resolve(process.platform));

ipcMain.handle("getStore", () => {
  return windowManager?.getEntireStore();
});

ipcMain.on("ping", (_, appName, message) =>
  console.log("Ping From: ", appName, " - ", message)
);

ipcMain.on("showNotification", (_, appName: string, message) => {
  const notification = {
    title: `${appName} Notification`,
    body: message
  };
  new Notification(notification).show();
});

ipcMain.on("sendEventToApps", (_, message) =>
  windowManager?.sendMessageToApp(message)
);

ipcMain.on("toggleAppView", () => windowManager?.toggleAppView());

ipcMain.on("openGoogleAuthWindow", () => {
  windowManager?.createGoogleAuthView();
});

ipcMain.on("openDocumentLink", (_, documentLink) =>
  shell.openExternal(documentLink)
);

ipcMain.on("toggleView", toggleWindowVisibility);

ipcMain.on("uploadLocalApp", () => {
  dialog
    .showOpenDialog({
      title: "Open Dialogue",
      message: "First Dialog",
      properties: ["openDirectory"]
    })
    .then(result => {
      // TODO
      console.log("result: ", result);
    })
    .catch(e => console.error(e));
});

ipcMain.on("openAppStore", () => {
  appStoreWindowManager.openWindow();
});

export const removeSetBrowserView = () => {
  windowManager?.removeSetBrowserView();
};
export const sendRouteToRedirect = (route: string) => {
  windowManager?.sendRouteToRedirect(route);
};
export const storeUserInfo = (userInfo: DisplayUserInfo) => {
  windowManager?.sendUpdatedStore("userInfo", userInfo);
};
