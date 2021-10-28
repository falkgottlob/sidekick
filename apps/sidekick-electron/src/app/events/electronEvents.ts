/**
 * This module is responsible on handling all the inter process communications
 * between the frontend to the electron backend.
 */

import fs from "fs";
import path from "path";

import {
  EventMetadata,
  EventScreen,
  EventToApp,
  EventType,
  StoreKey,
  UpdateOpenChannelUser
} from "@commure/sidekick-utils";
import { app, dialog, ipcMain, Notification, shell } from "electron";
import { v4 as uuidv4 } from "uuid";

import {
  EventManager,
  windowManager,
  appStoreWindowManager,
  terminalManager,
  StoreManager,
  openChannelManager
} from "../managers";
import { anAuthenticatedDeveloper, downloadZip } from "../utils";
import {hashAppFiles, createHash} from "../../../../../tools/generators/validateSidekickApps/index"

export class ElectronEvents {
  static toggleWindowVisibility = () => {
    if (ElectronEvents.isFocused() || windowManager.isWindowHidden) {
      windowManager.toggleWindowVisibility();
    }
  };

  static showWindow = () => {
    if (windowManager.isWindowHidden) {
      windowManager.toggleWindowVisibility();
    }
  };

  static folderSelector = () => {
    return dialog.showOpenDialogSync({
      title: "Select the project's folder",
      buttonLabel: "Select folder",
      properties: ["openDirectory"]
    });
  };

  static removeSetBrowserView = () => {
    windowManager?.setBrowserView(null);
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
      const uniqueId = `${uuidv4()}-${Date.now()}`;
      StoreManager.setElectronStoreValue(StoreKey.UNIQUE_DEVICE_ID, uniqueId);
      EventManager.track(EventType.INSTALL_SIDEKICK);
    }
  }

  static bootstrapElectronEvents(): Electron.IpcMain {
    this.initEventTrackingId();
    return ipcMain;
  }

  static isFocused(): boolean {
    let focused = windowManager.isFocused;
    if (appStoreWindowManager.isOpen()) {
      focused ||= appStoreWindowManager.isFocused;
    }
    return focused;
  }
}

ipcMain.handle("getDeveloperInfo", () =>
  StoreManager.getElectronStoreValue(StoreKey.DEVELOPER_INFO)
);

ipcMain.handle("getPlatform", () => Promise.resolve(process.platform));

ipcMain.handle("getReactStoreValues", () => StoreManager.getReactStore());

ipcMain.handle("getOpenChannelCreds", () =>
  StoreManager.getElectronStoreValue(StoreKey.OPEN_CHANNEL_CREDENTIALS)
);

ipcMain.handle(
  "downloadAppZip",
  (_event, bundle: string, appId: string, version: number) =>
    downloadZip(bundle, appId, version)
);

ipcMain.on("ping", (_event, appName, message) =>
  console.log("Ping From: ", appName, " - ", message)
);

ipcMain.on("showNotification", (_event, appName: string, message) => {
  const notification = {
    title: `${appName} Notification`,
    body: message
  };
  new Notification(notification).show();
});

ipcMain.on("sendEventToApps", (_event, message) =>
  windowManager.sendMessageToApp(message)
);

ipcMain.on("sendEventToElectron", (_event, action: EventToApp) =>
  windowManager.handleActions(action)
);

ipcMain.on("openGoogleAuthWindow", () => {
  windowManager?.createGoogleAuthView();
});

ipcMain.on("openDocumentLink", (_event, documentLink) =>
  shell.openExternal(documentLink)
);

ipcMain.on("toggleView", ElectronEvents.toggleWindowVisibility);

ipcMain.on("toggleBrowserView", (_event, view: string) =>
  windowManager.toggleBrowserView(view)
);

ipcMain.on(
  "trackEvent",
  (
    _,
    eventName: EventType,
    screenName: EventScreen,
    metadata?: EventMetadata
  ) => EventManager.track(eventName, screenName, metadata)
);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
ipcMain.on("closeBrowserView", (_event, _browserViewId: string) => {
  // use the _browserViewId once we support more views
  windowManager.closeBrowserView();
});

// sends app detail to the store
ipcMain.handle("sendLocalAppToStore", (_event, localAppDetail) => {
  StoreManager.setReactStoreValue(StoreKey.LOCAL_APPS, localAppDetail);
});

// updates react store based give a key/value
ipcMain.handle("updateReactStoreValue", (_event, key, value) => {
  StoreManager.setReactStoreValue(key, value);
});

ipcMain.handle("folderSelector", () => ElectronEvents.folderSelector());

ipcMain.handle("readDirectoryContents", (_event, path: string) =>
  fs.readdirSync(path)
);

ipcMain.handle("checkAppHash", async (_event, path: string, appName: string, appVersion: string) =>{
  const storedHash = "hashFetchedFromAzure"; //will need appName and appVersion to grab correct hash
  /*
  The azure blob should look like this:
  {
    "dev-app": {
      "versions": {
        "0.0.1": "103808j230..."
      }
    }
  }
  */
  const hashedFiles =  hashAppFiles(path)
  const currentAppHash = createHash(hashes)
  if (storedHash?.hash === currentAppHash?.hash){
    console.log("The app is verified as the same inital download")
  }else{
    console.log("Something changed in the app, it should not be launched")
  }
});

ipcMain.handle("readDirectoryStat", (_event, path: string) =>
  fs.statSync(path)
);

ipcMain.handle(
  "readFile",
  (
    _,
    fileName: string,
    filePath = __dirname,
    options = { encoding: "utf-8" }
  ) => fs.readFileSync(path.resolve(filePath, fileName), options)
);

ipcMain.handle("reloadBrowserView", () => windowManager.reloadBrowserView());

ipcMain.handle(
  "startLocalServer",
  (_event, args?: string[], options?: Record<string, unknown>) => {
    const process = terminalManager.startNewPtyProcess(args, options);
    terminalManager.onData(
      windowManager.sendLocalServerData.bind(windowManager)
    );
    return !!process;
  }
);

ipcMain.handle("openBrowserView", (_event, url, options) =>
  windowManager.openBrowserView(url, options)
);

ipcMain.handle("openDevToolsDevApp", () => windowManager.openDevToolsAppView());

ipcMain.handle("closeDevToolsDevApp", () =>
  windowManager.closeDevToolsAppView()
);

ipcMain.handle("killDevServer", () => terminalManager.killProcess());

ipcMain.on("openAppStore", () => {
  appStoreWindowManager.openWindow();
});

ipcMain.on("logout", () => {
  appStoreWindowManager.closeWindow();
  windowManager?.logout();
});

ipcMain.on("quitApp", async () => {
  // authenticated developers can choose to persist current credentials on app quit by avoiding logout
  if (!anAuthenticatedDeveloper()) {
    windowManager?.logout();
  }

  app.quit();
});

ipcMain.handle(
  "updateOpenChannelUserData",
  async (_event, updateData: UpdateOpenChannelUser) => {
    await openChannelManager.updateOpenChannelUser(updateData);
  }
);

ipcMain.handle("uninstallApp", async (_event, appToUninstall) =>
  openChannelManager.uninstallApp(appToUninstall)
);

ipcMain.handle("getHidden", () => windowManager.isWindowHidden);

ipcMain.handle("reloadAppStore", () => {
  appStoreWindowManager?.refresh();
});
