import os from "os";

import { BrowserWindow, app } from "electron";

import { environment } from "../environments/environment";
import { ElectronEvents } from "./events";
import { appStoreInterceptor } from "./interceptors";
import {
  appStoreWindowManager,
  updatesManager,
  windowManager
} from "./managers";
import { initializeMenu, destroyTray, registerTray } from "./utils";

export class App {
  public static isDevelopmentMode() {
    const isEnvironmentSet: boolean = "ELECTRON_IS_DEV" in process.env;
    const getFromEnvironment: boolean =
      parseInt(String(process.env.ELECTRON_IS_DEV), 10) === 1;

    return isEnvironmentSet ? getFromEnvironment : !environment.production;
  }

  public static isWindowsPlatform() {
    return os.platform() === "win32";
  }

  public static isMacPlatform() {
    return os.platform() === "darwin";
  }

  private static onReady() {
    // This method will be called when Electron has finished
    // initialization and is ready to create browser windows.
    // Some APIs can only be used after this event occurs.

    ElectronEvents.createWindow();
    updatesManager.checkForUpdates();

    registerTray(() => {
      app.focus({
        steal: true
      });
      for (const browserWindow of BrowserWindow.getAllWindows()) {
        if (!browserWindow.isFocused()) {
          browserWindow.showInactive();
        }
      }

      ElectronEvents.toggleWindowVisibility();
    });
    appStoreInterceptor();

    windowManager.onReady();
    appStoreWindowManager.onReady();
  }

  private static onActivate() {
    ElectronEvents.showWindow();
  }

  static main() {
    const gotTheLock = app.requestSingleInstanceLock();

    // If you didn't get the lock it means that the app is already opened and this new instance should be closed.
    if (!gotTheLock) {
      app.quit();
    } else {
      initializeMenu(App.isDevelopmentMode());

      // If someone tried to run a second instance, the already opened window should gain focus.
      app.on("second-instance", windowManager.focusWindow);

      app.on("activate", App.onActivate); // App is activated

      app.on("before-quit", () => {
        /*
          `app.quit()` attempts to close all open windows in the same way as a user might.
          Because `windowManager` sets `closable: false` on the main window, which disables user closing,
          `app.quit()` will fail to close the window and bail. Before we can proceed with the quit we must manually
          destroy the main window.
        */
        windowManager.destroy();
        destroyTray();
      });

      // Create myWindow, load the rest of the app, etc...
      app.on("ready", App.onReady); // App is ready to load data
    }
  }
}
