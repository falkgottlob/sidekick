import { BrowserWindow, shell, screen, app, autoUpdater } from "electron";
import { environment } from "../environments/environment";
import ElectronEvents from "./events/electron.events";
import { registerTray } from "./utils/tray";
import { SIDEKICK_UPDATE_URL } from "./utils/constants";
import { SidekickApplicationUpdater } from "./events/autoupdate";

export default class App {
  // Keep a global reference of the window object, if you don't, the window will
  // be closed automatically when the JavaScript object is garbage collected.
  static mainWindow: Electron.BrowserWindow;
  static application: Electron.App;
  static BrowserWindow;

  public static isDevelopmentMode() {
    const isEnvironmentSet: boolean = "ELECTRON_IS_DEV" in process.env;
    const getFromEnvironment: boolean =
      parseInt(process.env.ELECTRON_IS_DEV, 10) === 1;

    return isEnvironmentSet ? getFromEnvironment : !environment.production;
  }

  private static onWindowAllClosed(event: Event) {
    event.preventDefault();
    /*if (process.platform !== 'darwin') {
      App.application.quit();
    }*/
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
      // new SidekickApplicationUpdater(SIDEKICK_UPDATE_URL, autoUpdater);
    }
    registerTray(ElectronEvents.toggleWindowVisibility);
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

    App.BrowserWindow = browserWindow;
    App.application = app;

    App.application.on("window-all-closed", App.onWindowAllClosed); // Quit when all windows are closed.
    App.application.on("ready", App.onReady); // App is ready to load data
    App.application.on("activate", App.onActivate); // App is activated
  }
}
