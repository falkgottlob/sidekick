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

channels.GetDeveloperInfoChannel.setHandler(async () =>
  StoreManager.getElectronStoreValue(StoreKey.DEVELOPER_INFO)
);

channels.GetPlatformChannel.setHandler(() => Promise.resolve(process.platform));

channels.GetReactStoreValuesChannel.setHandler(async () =>
  StoreManager.getReactStore()
);

channels.GetOpenChannelCredsChannel.setHandler(async () =>
  StoreManager.getElectronStoreValue(StoreKey.OPEN_CHANNEL_CREDENTIALS)
);

channels.DownloadAppZipChannel.setHandler((bundle, appId, version) =>
  downloadZip(bundle, appId, version)
);

channels.PingChannel.setHandler(async (appName, message) =>
  console.log("Ping From: ", appName, " - ", message)
);

channels.ShowNotificationChannel.setHandler(
  async (appName: string, message) => {
    const notification = {
      title: `${appName} Notification`,
      body: message
    };
    new Notification(notification).show();
  }
);

channels.SendEventToElectronChannel.setHandler(async (action: EventToApp) =>
  windowManager.handleActions(action)
);

/*
 * Browser View Controls
 */

channels.CloseBrowserViewChannel.setHandler(async () =>
  browserViewManager.close()
);

channels.ReloadBrowserViewChannel.setHandler(async () =>
  browserViewManager.reload()
);

channels.OpenDevToolsBrowserViewChannel.setHandler(async () =>
  browserViewManager.openDevTools()
);

channels.CloseDevToolsBrowserViewChannel.setHandler(async () =>
  browserViewManager.closeDevTools()
);

channels.SetVisibleBrowserViewChannel.setHandler(async (visible: boolean) =>
  browserViewManager.setVisibility(visible)
);

channels.SetBoundsBrowserViewChannel.setHandler(async (bounds: Rectangle) =>
  browserViewManager.setBounds(bounds)
);

channels.OpenBrowserViewChannel.setHandler(
  async (options: CreateBrowserViewOptions) => {
    browserViewManager.create(options);
  }
);

channels.OpenGoogleAuthViewChannel.setHandler(async () => {
  googleClientManager.openAuthView();
});

channels.OpenDocumentLinkChannel.setHandler(async documentLink =>
  shell.openExternal(documentLink)
);

channels.ToggleViewChannel.setHandler(async () =>
  ElectronEvents.toggleWindowVisibility()
);

channels.TrackEventChannel.setHandler(
  async (
    eventName: EventType,
    screenName: EventScreen,
    metadata?: EventMetadata
  ) => EventManager.track(eventName, screenName, metadata)
);

// sends app detail to the store
channels.SendLocalAppToStoreChannel.setHandler(async localAppDetail => {
  StoreManager.setReactStoreValue(StoreKey.LOCAL_APPS, localAppDetail);
});

// updates react store based give a key/value
channels.UpdateReactStoreValueChannel.setHandler(async (key, value) => {
  StoreManager.setReactStoreValue(key, value);
});

channels.FolderSelectorChannel.setHandler(async () =>
  ElectronEvents.folderSelector()
);

channels.ReadDirectoryContentsChannel.setHandler(async (path: string) =>
  fs.readdirSync(path)
);

channels.ReadDirectoryStatChannel.setHandler(async (path: string) =>
  fs.statSync(path)
);

channels.ReadFileChannel.setHandler(
  async (
    fileName: string,
    filePath = __dirname,
    options = { encoding: "utf-8" }
  ) => fs.readFileSync(path.resolve(filePath, fileName), options)
);

channels.CheckHashedValueChannel.setHandler(
  async (path: string, safeName: string, appVersion: string) => {
    return verifyCurrentApp(path, safeName, appVersion);
  }
);

channels.StartLocalServerChannel.setHandler(
  async (args?: string[], options?: Record<string, unknown>) => {
    const process = terminalManager.startNewPtyProcess(args, options);
    terminalManager.onData(
      windowManager.sendLocalServerData.bind(windowManager)
    );
    return !!process;
  }
);

channels.KillDevServerChannel.setHandler(async () =>
  terminalManager.killProcess()
);

channels.OpenAppStoreChannel.setHandler(async () => {
  appStoreWindowManager.openWindow();
});

channels.LogoutChannel.setHandler(async () => {
  appStoreWindowManager.closeWindow();
  windowManager?.logout();
});

channels.QuitAppChannel.setHandler(async () => {
  // authenticated developers can choose to persist current credentials on app quit by avoiding logout
  if (!anAuthenticatedDeveloper()) {
    windowManager?.logout();
  }

  app.quit();
});

channels.UpdateOpenChannelUserDataChannel.setHandler(
  async (updateData: UpdateOpenChannelUser) => {
    await openChannelManager.updateOpenChannelUser(updateData);
  }
);

channels.UninstallAppChannel.setHandler(async appToUninstall =>
  openChannelManager.uninstallApp(appToUninstall)
);

channels.GetHiddenChannel.setHandler(async () => windowManager.isWindowHidden);

channels.ReloadAppStoreChannel.setHandler(async () => {
  appStoreWindowManager?.refresh();
});
