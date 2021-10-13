import { join, resolve } from "path";
import { format } from "url";

import {
  StoreKey,
  EventToApp,
  Actions,
  EventType,
  EventScreen,
  ReactStore
} from "@commure/sidekick-utils";
import { BrowserView, BrowserWindow, screen, app, Rectangle } from "electron";

import { App } from "../app";
import {
  APP_URL,
  DEFAULT_WEB_PREFERENCES,
  RENDERER_APP_NAME,
  SIDECAR_LOCAL_URL,
  getAppViewBounds,
  getClosedSidecarBounds,
  getSidecarBounds,
  getBrowserViewBounds,
  shouldForceLogout,
  shouldRefreshTokens,
  anAuthenticatedDeveloper
} from "../utils";
import { EventManager } from "./eventManager";
import { googleClientManager } from "./googleClientManager";
import { openChannelManager } from "./openChannelManager";
import { StoreManager } from "./storeManager";

class WindowManager {
  private window?: BrowserWindow;
  private appView?: BrowserView;
  private googleAuthWindow?: BrowserView;
  private isCurrentWindowHidden = true;
  private isWindowsFocused = false;
  private windowWorkArea?: Rectangle;

  get isWindowHidden() {
    return this.isCurrentWindowHidden;
  }

  private set isWindowHidden(newVal) {
    this.isCurrentWindowHidden = newVal;
  }

  get isFocused() {
    return this.isWindowsFocused;
  }

  private set isFocused(newVal) {
    this.isWindowsFocused = newVal;
  }

  private get workArea(): Rectangle {
    this.windowWorkArea ??= screen.getPrimaryDisplay().workArea;
    return this.windowWorkArea;
  }

  constructor() {
    // default to login screen if not an authenticated developer
    if (!anAuthenticatedDeveloper()) {
      StoreManager.setReactStoreValue(StoreKey.IS_AUTHENTICATED, false);
    }
  }

  onReady() {
    screen.on("display-metrics-changed", this.refreshPosition);
  }

  refreshPosition = () => {
    // clear work area cache
    this.windowWorkArea = undefined;

    if (!this.window) {
      this.initMainWindow();
    } else {
      if (this.isWindowHidden && process.platform === "darwin") {
        this.window?.setBounds(getClosedSidecarBounds(this.workArea), false);
      } else {
        this.window?.setBounds(getSidecarBounds(this.workArea), false);
      }
      this.googleAuthWindow?.setBounds(getBrowserViewBounds(this.workArea));
    }
  };

  initMainWindow() {
    if (this.window && !this.window.isVisible) {
      this.window.close();
      this.window = undefined;
    }
    if (!this.window) {
      const initialBounds =
        process.platform === "darwin"
          ? getClosedSidecarBounds(this.workArea)
          : getSidecarBounds(this.workArea);

      this.window = new BrowserWindow({
        ...initialBounds,
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: resolve(join(__dirname, "preloadWindow.js")),
          devTools: App.isDevelopmentMode()
        },
        resizable: false,
        frame: false,
        transparent: true,
        closable: false,
        movable: false,
        acceptFirstMouse: true
      });
      this.window.once("ready-to-show", () => {
        const notifyReact = (newValue: ReactStore) => {
          console.log("updating store", newValue);
          this.window?.webContents.send("updateStore", newValue);
        };
        StoreManager.getStoreObject().onDidChange(
          StoreKey.REACT_STORE,
          newValue => notifyReact(newValue)
        );
      });
      this.isFocused = this.window.isFocused();

      this.window.webContents.on("before-input-event", (_event, input) => {
        if (input.meta && input.key.toLowerCase() === "h") {
          app.hide();
        }
      });

      this.window.on("focus", () => {
        this.isFocused = true;
        const inactiveTime = StoreManager.getElectronStoreValue(
          StoreKey.INACTIVE_TIME
        );
        const tokenExpiry = StoreManager.getElectronStoreValue(
          StoreKey.TOKEN_EXPIRY
        );
        if (shouldForceLogout(inactiveTime)) {
          this.closeBrowserView();
          this.logout().catch(e => console.error(e));
        }
        if (
          StoreManager.getReactStoreValue(StoreKey.IS_AUTHENTICATED) &&
          shouldRefreshTokens(tokenExpiry)
        ) {
          googleClientManager.refreshTokens();
        }
      });

      this.window.on("blur", () => {
        this.isFocused = false;
        StoreManager.setElectronStoreValue(
          StoreKey.INACTIVE_TIME,
          new Date().toUTCString()
        );
      });

      this.window.on("closed", () => App.application.quit());

      if (process.platform === "win32") {
        // for when the display metrics changed while the window was hidden
        this.window.on("restore", this.refreshPosition);
      }
    }

    // Enables smooth window expansion from the right of the screen on Mac
    if (process.platform === "darwin") {
      setTimeout(() => this.toggleWindowVisibility(), 0);
    }
  }

  loadMainWindow() {
    if (!this.window) return;
    if (App.isDevelopmentMode()) {
      this.window.loadURL(SIDECAR_LOCAL_URL).catch(e => console.error(e));
      // Show devtools for main window
      this.window.webContents.openDevTools({ mode: "undocked" });
    } else {
      this.window
        .loadURL(
          format({
            pathname: join(__dirname, "..", RENDERER_APP_NAME, "index.html"),
            protocol: "file:",
            slashes: true
          })
        )
        .catch(e => console.error(e));
    }
  }

  async logout() {
    await googleClientManager.clearAuthCredentials();
  }

  focusWindow = () => {
    if (this.window?.isMinimized()) {
      this.window?.restore();
    }
    this.window?.focus();
  };

  setOnWindowRestore = (onWindowRestore: () => void) => {
    this.window?.on("restore", onWindowRestore);
  };

  setOnWindowShow = (onWindowShow: () => void) => {
    this.window?.on("show", onWindowShow);
  };

  toggleWindowVisibility() {
    if (process.platform === "darwin") {
      this.toggleVisibilityOnMac();
    } else {
      this.toggleVisibilityOnWindows();
    }
  }

  removeSetBrowserView() {
    this.window?.setBrowserView(null);
  }

  sendMessageToApp(message: EventToApp) {
    // warning: third party apps depend on this event, modify carefully.
    this.appView?.webContents.send("mainEvent", message);
  }

  handleActions(message: EventToApp) {
    if (message.type === Actions.NEW_APP_INSTALL) {
      StoreManager.setReactStoreValue(
        StoreKey.NEW_APP_LOADING,
        message.payload as string
      );
    }
    if (message.type === Actions.APP_INSTALLED) {
      EventManager.track(EventType.INSTALL_APP, EventScreen.EXPLORE_APPS);
      openChannelManager.updateInstalledApps();
    }
  }

  sendLocalServerData(data: string) {
    this.window?.webContents.send("devServerUp", [data.toString()]);
  }

  openBrowserView(
    url = APP_URL,
    { enableDevTools, boundaries, autoResize } = {
      boundaries: getAppViewBounds(this.workArea),
      enableDevTools: false,
      autoResize: { width: true, height: true }
    }
  ) {
    if (!this.appView) {
      this.appView = new BrowserView({
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: resolve(join(__dirname, "preloadView.js")),
          devTools: enableDevTools
        }
      });
      this.appView.setAutoResize(autoResize);
      this.appView.webContents
        .loadURL(url)
        .then(() => {
          this.window?.setBrowserView(this.appView);
          this.appView?.setBounds(boundaries);
        })
        .catch(e => console.error(e));
      if (this.appView) {
        this.appView.webContents.on("did-finish-load", () => {
          this.window?.webContents.send("did-finish-load");
        });
        this.appView.webContents.on(
          "did-fail-load",
          (_event, errorCode, errorDescription) => {
            this.window?.webContents.send("did-fail-load", [
              errorCode,
              errorDescription
            ]);
          }
        );
      }
    }
  }

  openDevToolsAppView() {
    if (this.appView) {
      this.appView.webContents.openDevTools({ mode: "undocked" });
      return true;
    }
    return false;
  }

  reloadBrowserView() {
    if (this.appView) {
      this.appView.webContents.reload();
    }
  }

  closeBrowserView() {
    if (this.appView) {
      this.window?.removeBrowserView(this.appView);
      this.appView = undefined;
    }
  }

  closeDevToolsAppView() {
    if (this.appView) {
      this.appView.webContents.closeDevTools();
      return true;
    }
    return false;
  }

  toggleSettingsView() {
    const currentView = this.window.getBrowserView();

    if (currentView !== null) {
      this.window.removeBrowserView(currentView);
    }
  }

  toggleAppView() {
    const nextBrowserView = this.googleAuthWindow || this.appView;

    if (nextBrowserView) {
      this.window.setBrowserView(nextBrowserView);
    }
  }

  toggleBrowserView(view: string) {
    switch (view) {
      case "settings":
        this.toggleSettingsView();
        break;
      case "appView":
        this.toggleAppView();
        break;
    }
  }

  private toggleVisibilityOnMac() {
    if (this.isWindowHidden) {
      this.isWindowHidden = false;
      this.window?.show();
      this.window?.setBounds(getSidecarBounds(this.workArea), true);
    } else {
      this.isWindowHidden = true;
      this.window?.setBounds(getClosedSidecarBounds(this.workArea), true);
      setTimeout(() => {
        this.window?.hide();
      }, 100);
    }
  }

  private toggleVisibilityOnWindows() {
    if (!this.window?.isMinimized()) {
      this.window?.minimize();
    } else {
      this.window?.restore();
    }
  }

  clearGoogleAuthWindow() {
    this.googleAuthWindow = undefined;
  }

  async createGoogleAuthView() {
    this.googleAuthWindow = new BrowserView({
      webPreferences: {
        ...DEFAULT_WEB_PREFERENCES
      }
    });
    try {
      const authUrl = await googleClientManager.getAuthUrl();
      authUrl && this.googleAuthWindow.webContents.loadURL(authUrl);
      this.window?.setBrowserView(this.googleAuthWindow);
      this.googleAuthWindow.setBounds(getBrowserViewBounds(this.workArea));
    } catch (error) {
      console.error(error);
    }

    const getTokens = (authRedirectUri: string) =>
      googleClientManager.getTokens(authRedirectUri);
    const fetchPersonData = () => googleClientManager.fetchPersonData();
    this.googleAuthWindow.webContents.on(
      "did-redirect-navigation",
      async (_, authRedirectUri) => {
        try {
          await getTokens(authRedirectUri);
          await fetchPersonData();
        } catch (error) {
          console.error(error);
        }
      }
    );
  }

  destroy() {
    this.window.destroy();
  }
}

export const windowManager = new WindowManager();
