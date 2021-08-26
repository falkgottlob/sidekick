/**
 * This module is responsible on handling all the inter process communications
 * between the frontend to the electron backend.
 */

import { app, dialog, ipcMain, Notification, shell } from "electron";
import fs from "fs";
import path from "path";
import ManagersContainer from "../managers/managersContainer";
import { StoreManager } from "../managers/store-manager";
import { LOCAL_APPS } from "../utils/constants";

const windowManager = ManagersContainer.getWindowManager();
const appStoreWindowManager = ManagersContainer.getAppStoreWindowManager();

export default class ElectronEvents {
  static toggleWindowVisibility = () => {
    windowManager.toggleWindowVisibility();
  };

  static folderSelector = () => {
    return dialog.showOpenDialog({
      title: "Select the project's folder",
      buttonLabel: "select folder",
      properties: ["openDirectory"]
    });
  };

  static removeSetBrowserView = () => {
    windowManager?.removeSetBrowserView();
  };
  static clearAuthWindow = () => {
    windowManager?.clearGoogleAuthWindow();
  };

  static handleWindowRestore = () => appStoreWindowManager.focusWindow();

  static createWindow = (): void => {
    windowManager.initMainWindow();
    windowManager.loadMainWindow();
    windowManager.setOnWindowRestore(ElectronEvents.handleWindowRestore);
    windowManager.setOnWindowShow(ElectronEvents.handleWindowRestore);
  };

  static bootstrapElectronEvents(): Electron.IpcMain {
    return ipcMain;
  }
}

ipcMain.handle("getPlatform", () => Promise.resolve(process.platform));

ipcMain.handle("getReactStoreValues", () => StoreManager.getReactStore());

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

ipcMain.on("toggleView", ElectronEvents.toggleWindowVisibility);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
ipcMain.on("closeBrowserView", (_, _browserViewId: string) => {
  // use the _browserViewId once we support more views
  windowManager.closeBrowserView();
});

// sends app detail to the store
ipcMain.handle("sendLocalAppToStore", (_, localAppDetail) => {
  StoreManager.setReactStoreValue(LOCAL_APPS, localAppDetail);
});

ipcMain.handle("folderSelector", () =>
  ElectronEvents.folderSelector().then(paths => paths.filePaths)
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
