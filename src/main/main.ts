import {
  app,
  ipcMain,
  Notification,
  autoUpdater,
  shell,
  dialog
} from "electron";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { sumArray } from "bluejay";
import fs from "fs";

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

const folderSelector = () => {
  return dialog.showOpenDialog({
    title: "Select the project's folder",
    buttonLabel: "select folder",
    properties: ["openDirectory"]
  });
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
// eslint-disable-next-line @typescript-eslint/no-unused-vars
ipcMain.on("close-browser-view", (_, _browserViewId: string) => {
  // use the _browserViewId once we support more views
  windowManager?.closeBrowserView();
});

ipcMain.handle("folder-selector", () =>
  folderSelector().then(paths => paths.filePaths)
);

ipcMain.handle("read-directory-contents", (event, path: string) =>
  fs.readdirSync(path)
);

ipcMain.handle("read-directory-stat", (event, path: string) =>
  fs.statSync(path)
);

ipcMain.handle(
  "read-file",
  (
    event,
    filePath = __dirname,
    fileName: string,
    options = { encoding: "utf-8" }
  ) => fs.readFileSync(path.resolve(filePath, fileName), options)
);

ipcMain.handle(
  "start-local-server",
  (event, command: string, args?: string[], options?: {}) =>
    windowManager?.startLocalServer(command, args, options)
);

ipcMain.handle("open-browser-view", (event, url, options) =>
  windowManager?.openBrowserView(url, options)
);

ipcMain.handle("open-dev-tools-dev-app", () =>
  windowManager?.openDevToolsAppView()
);

ipcMain.handle("close-dev-tools-dev-app", () =>
  windowManager?.closeDevToolsAppView()
);

ipcMain.handle("kill-dev-server", () => windowManager?.killLocalServer());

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
