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

import { WindowManager } from "./window-manager";
import { SidekickApplicationUpdater } from "./autoupdate";
import { LOCAL_APPS, SIDEKICK_UPDATE_URL } from "./constants";
import { registerTray } from "./tray";
import { ElectronStoreValue } from "@/renderer/types";
import { AppStoreWindowManager } from "./app-store-window-manager";

dotenv.config(); // Load environment variables at root

const windowManager = new WindowManager();
const appStoreWindowManager = new AppStoreWindowManager();

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);

const handleWindowRestore = () => appStoreWindowManager.focusWindow();

const createWindow = (): void => {
  windowManager.initializeWindow();
  windowManager.setOnWindowRestore(handleWindowRestore);
  windowManager.setOnWindowShow(handleWindowRestore);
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

ipcMain.handle("getReactStoreValues", () => {
  return windowManager?.getReactStore();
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
  windowManager.sendMessageToApp(message)
);

ipcMain.on("openGoogleAuthWindow", () => {
  windowManager?.createGoogleAuthView();
});

ipcMain.on("openDocumentLink", (_, documentLink) =>
  shell.openExternal(documentLink)
);

ipcMain.on("toggleView", toggleWindowVisibility);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
ipcMain.on("closeBrowserView", (_, _browserViewId: string) => {
  // use the _browserViewId once we support more views
  windowManager.closeBrowserView();
});

// sends app detail to the store
ipcMain.handle("sendLocalAppToStore", (_, localAppDetail) => {
  windowManager?.setReactStoreValue(LOCAL_APPS, localAppDetail);
});

ipcMain.handle("folderSelector", () =>
  folderSelector().then(paths => paths.filePaths)
);

ipcMain.handle("readDirectoryContents", (event, path: string) =>
  fs.readdirSync(path)
);

ipcMain.handle("readDirectoryStat", (event, path: string) => fs.statSync(path));

ipcMain.handle(
  "readFile",
  (
    event,
    fileName: string,
    filePath = __dirname,
    options = { encoding: "utf-8" }
  ) => fs.readFileSync(path.resolve(filePath, fileName), options)
);

ipcMain.handle(
  "startLocalServer",
  (
    event,
    command: string,
    args?: string[],
    options?: Record<string, unknown>
  ) => windowManager.startLocalServer(command, args, options)
);

ipcMain.handle("openBrowserView", (event, url, options) =>
  windowManager.openBrowserView(url, options)
);

ipcMain.handle("openDevToolsDevApp", () => windowManager.openDevToolsAppView());

ipcMain.handle("closeDevToolsDevApp", () =>
  windowManager.closeDevToolsAppView()
);

ipcMain.handle("killDevServer", () => windowManager.killLocalServer());

ipcMain.on("openAppStore", () => {
  appStoreWindowManager.openWindow();
});

ipcMain.on("logout", () => {
  windowManager?.logout();
});

ipcMain.on("quitApp", () => {
  windowManager?.logout();
  // TODO: check if this can be done by using app.quit()
  app.exit();
});

export const removeSetBrowserView = () => {
  windowManager?.removeSetBrowserView();
};
export const clearAuthWindow = () => {
  windowManager?.clearGoogleAuthWindow();
};
export const updateElectronStore = (key: string, value: ElectronStoreValue) => {
  windowManager?.setStoreValue(key, value);
};
export const updateReactStore = (key: string, value: ElectronStoreValue) => {
  windowManager?.setReactStoreValue(key, value);
};
