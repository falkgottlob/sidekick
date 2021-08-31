/**
 * This module is responsible on handling all the inter process communications
 * between the frontend to the electron backend.
 */

import { app, dialog, ipcMain, Notification, shell } from "electron";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

import { ManagersContainer } from "../managers/managersContainer";
import { StoreManager } from "../managers/store-manager";

import { EventMetadata, EventType, StoreKey } from "@sidekick/sidekick-utils";
import { EventManager } from "../managers/event-manager";
import { anAuthenticatedDeveloper } from "../utils/helpers/helpers";

const windowManager = ManagersContainer.getWindowManager();
const appStoreWindowManager = ManagersContainer.getAppStoreWindowManager();

export class ElectronEvents {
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

  private static initEventTrackingId() {
    // If it's the first time opening the app, a new device id is assigned
    // and the INSTALLATION event is triggered
    if (!StoreManager.getElectronStoreValue(StoreKey.UNIQUE_DEVICE_ID)) {
      const uniqueID = `${uuidv4()}-${Date.now()}`;
      StoreManager.setElectronStoreValue(StoreKey.UNIQUE_DEVICE_ID, uniqueID);
      EventManager.track(EventType.INSTALL_SIDEKICK);
    }
  }

  static bootstrapElectronEvents(): Electron.IpcMain {
    this.initEventTrackingId();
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

ipcMain.on("toggleSettingsInBrowserView", (_, view: string) =>
  windowManager.toggleBrowserView(view)
);

ipcMain.on(
  "trackEvent",
  (_, eventName: EventType, screenName: string, metadata?: EventMetadata) =>
    EventManager.track(eventName, screenName, metadata)
);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
ipcMain.on("closeBrowserView", (_, _browserViewId: string) => {
  // use the _browserViewId once we support more views
  windowManager.closeBrowserView();
});

// sends app detail to the store
ipcMain.handle("sendLocalAppToStore", (_, localAppDetail) => {
  StoreManager.setReactStoreValue(StoreKey.LOCAL_APPS, localAppDetail);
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

ipcMain.handle("reloadBrowserView", () => windowManager.reloadBrowserView());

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

ipcMain.on("quitApp", async () => {
  // authenticated developers can choose to persist current credentials on app quit by avoiding logout
  if (!anAuthenticatedDeveloper()) {
    windowManager?.logout();
  }
  // TODO: check if this can be done by using app.quit()
  app.exit();
});
