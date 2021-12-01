import path, { join } from "path";
import { format } from "url";

import { EventType, StoreKey } from "@commure/sidekick-utils";
import { BrowserWindow, screen, Rectangle, app } from "electron";
import jwtTokenDecode from "jwt-decode";

import { App } from "../app";
import {
  APP_STORE_NAME,
  APP_STORE_URL,
  DEFAULT_WEB_PREFERENCES,
  getAppStoreBounds,
  shouldRefreshTokens
} from "../utils";
import { EventManager } from "./eventManager";
import { googleClientManager } from "./googleClientManager";
import { storeManager } from "./storeManager";

class AppStoreWindowManager {
  private appStoreWindow: BrowserWindow | undefined;
  private isWindowFocused = false;
  private windowWorkArea: Rectangle | undefined;
  private nextFailedLoadIsDueToReload = false;

  get isFocused() {
    return this.isWindowFocused;
  }

  private set isFocused(newVal) {
    this.isWindowFocused = newVal;
  }

  get workArea() {
    this.windowWorkArea ??= screen.getPrimaryDisplay().workArea;
    return this.windowWorkArea;
  }

  onReady() {
    screen.on("display-metrics-changed", this.refreshPosition);
  }

  refreshPosition = () => {
    // clear work area cache
    this.windowWorkArea = undefined;
  };

  refresh() {
    this.nextFailedLoadIsDueToReload = true;
    this.appStoreWindow?.reload();
  }

  openWindow() {
    if (this.appStoreWindow && !this.appStoreWindow.isVisible()) {
      this.appStoreWindow.close();
      this.appStoreWindow = undefined;
    }

    // In the case that the App Store window already exists
    // selecting to "Open Window" wil trigger it to come
    // back to focus
    if (this.appStoreWindow) {
      this.focusWindow();
    }

    if (!this.appStoreWindow) {
      this.appStoreWindow = new BrowserWindow({
        ...getAppStoreBounds(this.workArea),
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: path.resolve(path.join(__dirname, "preloadWindow.js")),
          devTools: App.isDevelopmentMode(),
          webSecurity: true
        },
        minimizable: false,
        maximizable: false,
        autoHideMenuBar: true,
        acceptFirstMouse: true
      });

      this.isFocused = this.appStoreWindow.isFocused();

      const focus = () => {
        this.isFocused = true;

        const credentials = storeManager.get(StoreKey.OPEN_CHANNEL_CREDENTIALS);
        if (credentials?.accessToken) {
          const { exp } = jwtTokenDecode<{ exp: number }>(
            credentials.accessToken
          );
          if (exp && shouldRefreshTokens(exp * 1000)) {
            googleClientManager.refreshTokens();
          }
        }
      };

      const blur = () => {
        this.isFocused = false;
      };

      this.appStoreWindow.on("focus", focus);

      this.appStoreWindow.on("blur", blur);

      if (App.isMacPlatform()) {
        this.appStoreWindow.webContents.on(
          "before-input-event",
          (_event, input) => {
            if (input.meta && input.key.toLowerCase() === "h") {
              app.hide();
            }
          }
        );
      }

      this.appStoreWindow.webContents.on("did-fail-load", async err => {
        if (this.nextFailedLoadIsDueToReload) {
          this.nextFailedLoadIsDueToReload = false;
          await this.loadAppstoreProd();
        } else {
          alert(err);
        }
      });

      EventManager.track(EventType.OPEN_APP_STORE);
      this.appStoreWindow.removeMenu();

      this.appStoreWindow.on("close", () => {
        this.appStoreWindow = undefined;
        blur();
      });

      this.loadMainWindow();
    }
  }

  async loadAppstoreProd() {
    return this.appStoreWindow
      ?.loadURL(
        format({
          pathname: join(__dirname, "..", APP_STORE_NAME, "index.html"),
          protocol: "file:",
          slashes: true
        })
      )
      .catch(e => console.error(e));
  }

  async loadMainWindow() {
    if (!this.appStoreWindow) return;
    if (App.isDevelopmentMode()) {
      this.appStoreWindow.loadURL(APP_STORE_URL).catch(e => console.error(e));
    } else {
      await this.loadAppstoreProd();
    }
  }

  focusWindow() {
    this.appStoreWindow?.focus();
  }

  closeWindow() {
    if (this.appStoreWindow) {
      this.appStoreWindow.close();
    }
  }

  isOpen() {
    if (this.appStoreWindow) {
      return !this.appStoreWindow.isDestroyed();
    }
    return false;
  }
}

export const appStoreWindowManager = new AppStoreWindowManager();
