import { BrowserWindow, screen, Size } from "electron";
import path, { join } from "path";

<<<<<<< HEAD
import { EventType } from "@sidekick/sidekick-utils";
import { EventManager } from "./event-manager";
import { APP_STORE_URL, DEFAULT_WEB_PREFERENCES } from "../utils/constants";
=======
import {
  APP_STORE_NAME,
  APP_STORE_URL,
  DEFAULT_WEB_PREFERENCES
} from "../utils/constants";
>>>>>>> 28b98b5af8a25aa45356f3fdc4428d826e62c052
import { getAppStoreBounds } from "../utils/helpers/helpers";
import { App } from "../app";
import { format } from "url";

class AppStoreWindowManager {
  private appStoreWindow: BrowserWindow | undefined;
  _screenSize: Size | undefined;

  get screenSize() {
    this._screenSize ??= screen.getPrimaryDisplay().workAreaSize;
    return this._screenSize;
  }

  openWindow() {
    if (this.appStoreWindow && !this.appStoreWindow.isVisible()) {
      this.appStoreWindow.close();
      this.appStoreWindow = undefined;
    }

    if (!this.appStoreWindow) {
      this.appStoreWindow = new BrowserWindow({
        ...getAppStoreBounds(this.screenSize),
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: path.resolve(path.join(__dirname, "preload-window.js")),
          devTools: App.isDevelopmentMode()
        },
        resizable: false,
        minimizable: false,
        maximizable: false,
        autoHideMenuBar: true
      });

      EventManager.track(EventType.OPEN_APP_STORE);
      this.appStoreWindow.removeMenu();

      this.appStoreWindow.on("close", () => (this.appStoreWindow = undefined));

      this.loadMainWindow();
    }
  }

  loadMainWindow() {
    if (!this.appStoreWindow) return;
    if (App.isDevelopmentMode()) {
      this.appStoreWindow.loadURL(APP_STORE_URL).catch(e => console.error(e));
    } else {
      this.appStoreWindow
        .loadURL(
          format({
            pathname: join(__dirname, "..", APP_STORE_NAME, "index.html"),
            protocol: "file:",
            slashes: true
          })
        )
        .catch(e => console.error(e));
    }
  }

  focusWindow() {
    this.appStoreWindow?.focus();
  }
}

export const appStoreWindowManager = new AppStoreWindowManager();
