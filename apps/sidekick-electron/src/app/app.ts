import os from "os";

import { BrowserWindow, shell, app } from "electron";

import { environment } from "../environments/environment";
import { ElectronEvents } from "./events";
import { appStoreInterceptor } from "./interceptors";
import { appStoreWindowManager, windowManager } from "./managers";
import { initializeMenu, destroyTray, registerTray } from "./utils";

export class App {
  // Keep a global reference of the window object, if you don't, the window will
  // be closed automatically when the JavaScript object is garbage collected.
  static mainWindow: Electron.BrowserWindow;
  static application: Electron.App;
  static browserWindow;

  public static isDevelopmentMode() {
    const isEnvironmentSet: boolean = "ELECTRON_IS_DEV" in process.env;
    const getFromEnvironment: boolean =
      parseInt(process.env.ELECTRON_IS_DEV, 10) === 1;

    return isEnvironmentSet ? getFromEnvironment : !environment.production;
  }

  public static isWindowsPlatform() {
    return os.platform() === "win32";
  }

  public static isMacPlatform() {
    return os.platform() === "darwin";
  }

  private static onClose() {
    // Dereference the window object, usually you would store windows
    // in an array if your app supports multi windows, this is the time
    // when you should delete the corresponding element.
    App.mainWindow = null;
  }

  private static onRedirect(event: Event, url: string) {
    if (url !== App.mainWindow.webContents.getURL()) {
      // this is a normal external redirect, open it in a new browser window
      event.preventDefault();
      shell.openExternal(url);
    }
  }

  private static onReady() {
    // This method will be called when Electron has finished
    // initialization and is ready to create browser windows.
    // Some APIs can only be used after this event occurs.

    ElectronEvents.createWindow();
    // Wait until app is ready making sure constant in App has been updated
    // And make sure it's not running in dev
    // If you get a code sign error on startup then autoUpdater is running and it is highly
    // advised that it does not run in development mode
    if (app.isPackaged) {
      // new AutoUpdateEvents(SIDEKICK_UPDATE_URL, autoUpdater);
    }
    registerTray(() => {
      // macOS has special semantics regarding active app vs focused window
      // that we need to account for here
      if (process.platform === "darwin") {
        App.application.focus({
          steal: true
        });
        for (const browserWindow of BrowserWindow.getAllWindows()) {
          if (!browserWindow.isFocused()) {
            browserWindow.showInactive();
          }
        }
      }

      ElectronEvents.toggleWindowVisibility();
    });
    appStoreInterceptor();

    windowManager.onReady();
    appStoreWindowManager.onReady();
  }

  private static onActivate() {
    ElectronEvents.toggleWindowVisibility();

    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (App.mainWindow === null) {
      App.onReady();
    }
  }

  static main(app: Electron.App, browserWindow: typeof BrowserWindow) {
    // we pass the Electron.App object and the
    // Electron.BrowserWindow into this function
    // so this class has no dependencies. This
    // makes the code easier to write tests for

    App.browserWindow = browserWindow;
    App.application = app;

    const gotTheLock = App.application.requestSingleInstanceLock();

    // If you didn't get the lock it means that the app is already opened and this new instance should be closed.
    if (!gotTheLock) {
      App.application.quit();
    } else {
      initializeMenu(App.isDevelopmentMode());

      // If someone tried to run a second instance, the already opened window should gain focus.
      App.application.on("second-instance", windowManager.focusWindow);

      App.application.on("activate", App.onActivate); // App is activated

      App.application.on("before-quit", () => {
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
      App.application.on("ready", App.onReady); // App is ready to load data
    }
  }
}
