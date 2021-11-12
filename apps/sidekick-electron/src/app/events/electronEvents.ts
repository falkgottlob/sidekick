/**
 * This module is responsible on handling all the inter process communications
 * between the frontend to the electron backend.
 */

import fs from "fs";
import path from "path";

import {
  CreateBrowserViewOptions,
  EventMetadata,
  EventScreen,
  EventToApp,
  EventType,
  StoreKey,
  UpdateOpenChannelUser
} from "@commure/sidekick-utils";
import { app, dialog, ipcMain, Notification, Rectangle, shell } from "electron";
import { v4 as uuidv4 } from "uuid";

import * as channels from "../api/channels";
import {
  EventManager,
  windowManager,
  appStoreWindowManager,
  terminalManager,
  StoreManager,
  openChannelManager,
  googleClientManager,
  browserViewManager
} from "../managers";
import {
  anAuthenticatedDeveloper,
  downloadZip,
  verifyCurrentApp
} from "../utils";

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

channels.getDeveloperInfo.setHandler(async () =>
  StoreManager.getElectronStoreValue(StoreKey.DEVELOPER_INFO)
);

channels.getPlatform.setHandler(() => Promise.resolve(process.platform));

channels.getReactStoreValues.setHandler(async () =>
  StoreManager.getReactStore()
);

channels.getOpenChannelCreds.setHandler(async () =>
  StoreManager.getElectronStoreValue(StoreKey.OPEN_CHANNEL_CREDENTIALS)
);

channels.downloadAppZip.setHandler((bundle, appId, version) =>
  downloadZip(bundle, appId, version)
);

channels.ping.setHandler(async (appName, message) =>
  console.log("Ping From: ", appName, " - ", message)
);

channels.showNotification.setHandler(async (appName: string, message) => {
  const notification = {
    title: `${appName} Notification`,
    body: message
  };
  new Notification(notification).show();
});

channels.sendEventToElectron.setHandler(async (action: EventToApp) =>
  windowManager.handleActions(action)
);

/*
 * Browser View Controls
 */

channels.closeBrowserView.setHandler(async () => browserViewManager.close());

channels.reloadBrowserView.setHandler(async () => browserViewManager.reload());

channels.openDevToolsBrowserView.setHandler(async () =>
  browserViewManager.openDevTools()
);

channels.closeDevToolsBrowserView.setHandler(async () =>
  browserViewManager.closeDevTools()
);

channels.setVisibleBrowserView.setHandler(async (visible: boolean) =>
  browserViewManager.setVisibility(visible)
);

channels.setBoundsBrowserView.setHandler(async (bounds: Rectangle) =>
  browserViewManager.setBounds(bounds)
);

channels.openBrowserView.setHandler(
  async (options: CreateBrowserViewOptions) => {
    browserViewManager.create(options);
  }
);

channels.openGoogleAuthView.setHandler(async () => {
  googleClientManager.openAuthView();
});

channels.openDocumentLink.setHandler(async documentLink =>
  shell.openExternal(documentLink)
);

channels.toggleView.setHandler(async () =>
  ElectronEvents.toggleWindowVisibility()
);

channels.trackEvent.setHandler(
  async (
    eventName: EventType,
    screenName: EventScreen,
    metadata?: EventMetadata
  ) => EventManager.track(eventName, screenName, metadata)
);

// sends app detail to the store
channels.sendLocalAppToStore.setHandler(async localAppDetail => {
  StoreManager.setReactStoreValue(StoreKey.LOCAL_APPS, localAppDetail);
});

// updates react store based give a key/value
channels.updateReactStoreValue.setHandler(async (key, value) => {
  StoreManager.setReactStoreValue(key, value);
});

channels.folderSelector.setHandler(async () => ElectronEvents.folderSelector());

channels.readDirectoryContents.setHandler(async (path: string) =>
  fs.readdirSync(path)
);

channels.readDirectoryStat.setHandler(async (path: string) =>
  fs.statSync(path)
);

channels.readFile.setHandler(
  async (
    fileName: string,
    filePath = __dirname,
    options = { encoding: "utf-8" }
  ) => fs.readFileSync(path.resolve(filePath, fileName), options)
);

channels.checkHashedValue.setHandler(
  async (path: string, safeName: string, appVersion: string) => {
    return verifyCurrentApp(path, safeName, appVersion);
  }
);

channels.startLocalServer.setHandler(
  async (args?: string[], options?: Record<string, unknown>) => {
    const process = terminalManager.startNewPtyProcess(args, options);
    terminalManager.onData(
      windowManager.sendLocalServerData.bind(windowManager)
    );
    return !!process;
  }
);

channels.killDevServer.setHandler(async () => terminalManager.killProcess());

channels.openAppStore.setHandler(async () => {
  appStoreWindowManager.openWindow();
});

channels.logout.setHandler(async () => {
  appStoreWindowManager.closeWindow();
  windowManager?.logout();
});

channels.quitApp.setHandler(async () => {
  // authenticated developers can choose to persist current credentials on app quit by avoiding logout
  if (!anAuthenticatedDeveloper()) {
    windowManager?.logout();
  }

  app.quit();
});

channels.updateOpenChannelUserData.setHandler(
  async (updateData: UpdateOpenChannelUser) => {
    await openChannelManager.updateOpenChannelUser(updateData);
  }
);

channels.uninstallApp.setHandler(async appToUninstall =>
  openChannelManager.uninstallApp(appToUninstall)
);

channels.getHidden.setHandler(async () => windowManager.isWindowHidden);

channels.reloadAppStore.setHandler(async () => {
  appStoreWindowManager?.refresh();
});
