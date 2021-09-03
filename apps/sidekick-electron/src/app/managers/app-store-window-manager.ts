import { BrowserWindow, screen, Size } from "electron";
import path, { join } from "path";

import {
  APP_STORE_NAME,
  APP_STORE_URL,
  DEFAULT_WEB_PREFERENCES
} from "../utils/constants";
import { getAppStoreBounds } from "../utils/helpers/helpers";
import { App } from "../app";
import { format } from "url";

export class AppStoreWindowManager {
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
