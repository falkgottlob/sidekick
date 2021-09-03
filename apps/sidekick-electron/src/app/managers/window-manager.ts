import { BrowserView, BrowserWindow, screen, Size } from "electron";
import { join, resolve } from "path";
import { ChildProcessWithoutNullStreams, spawn } from "child_process";

import { StoreKey, StoreValue, EventToApp } from "@sidekick/sidekick-utils";
import {
  APP_URL,
  DEFAULT_WEB_PREFERENCES,
  RENDERER_APP_NAME,
  SIDECAR_BACKGROUND_COLOR,
  SIDECAR_LOCAL_URL
} from "../utils/constants";
import {
  getAppViewBounds,
  getClosedSidecarBounds,
  getSidecarBounds,
  getBrowserViewBounds,
  shouldForceLogout,
  shouldRefreshTokens,
  anAuthenticatedDeveloper
} from "../utils/helpers/helpers";
import { GoogleClientManager } from "./googleClientManager";
import { StoreManager } from "./store-manager";
import { format } from "url";
import { ManagersContainer } from "./managersContainer";
import { App } from "../app";

export class WindowManager {
  private window?: BrowserWindow;
  private appView?: BrowserView;
  private googleAuthWindow?: BrowserView;
  private googleClientManager?: GoogleClientManager;
  private devServer: ChildProcessWithoutNullStreams | undefined;
  private isWindowHidden = true;
  _screenSize?: Size;

  constructor() {
    // default to login screen if not an authenticated developer
    if (!anAuthenticatedDeveloper()) {
      StoreManager.setReactStoreValue(StoreKey.IS_AUTHENTICATED, false);
    }
  }

  get screenSize() {
    this._screenSize ??= screen.getPrimaryDisplay().workAreaSize;
    return this._screenSize;
  }

  initMainWindow() {
    if (this.window && !this.window.isVisible) {
      this.window.close();
      this.window = undefined;
    }
    if (!this.window) {
      const initialBounds =
        process.platform === "darwin"
          ? getClosedSidecarBounds(this.screenSize)
          : getSidecarBounds(this.screenSize);

      this.window = new BrowserWindow({
        ...initialBounds,
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: resolve(join(__dirname, "preload-window.js"))
          // TODO: Remove commented out section for when
          // we're ready to be in production
          // devTools: App.isDevelopmentMode()
        },
        backgroundColor: SIDECAR_BACKGROUND_COLOR,
        resizable: false,
        frame: false,
        closable: false
      });
      this.window.once("ready-to-show", () => {
        const notifyReact = (newValue: StoreValue) => {
          this.window?.webContents.send("updateStore", newValue);
        };
        StoreManager.getStoreObject().onDidChange(
          StoreKey.REACT_STORE,
          newValue => {
            notifyReact(newValue as StoreValue);
          }
        );
      });

      this.window.on("focus", () => {
        const inactiveTime = StoreManager.getElectronStoreValue(
          StoreKey.INACTIVE_TIME
        ) as string;
        const tokenExpiry = StoreManager.getElectronStoreValue(
          StoreKey.TOKEN_EXPIRY
        ) as string;
        if (shouldForceLogout(inactiveTime)) {
          this.logout().catch(e => console.error(e));
        }
        if (shouldRefreshTokens(tokenExpiry)) {
          this.googleClientManager?.refreshTokens();
        }
      });

      this.window.on("blur", () => {
        StoreManager.setElectronStoreValue(StoreKey.INACTIVE_TIME, new Date());
      });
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
    if (await this.googleClientManager?.clearAuthCredentials()) {
      this.googleClientManager = undefined;
    }
  }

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

  startLocalServer(
    command: string,
    args?: string[],
    options?: Record<string, unknown>
  ) {
    this.devServer = spawn(command, args, options);
    this.devServer.stdout.on("data", (data: string) => {
      this.window?.webContents.send("devServerUp", [data.toString()]);
    });

    this.devServer.on("error", (error: Error) => {
      this.window?.webContents.send("devServerUp", [undefined, error.message]);
    });
    return this.devServer.pid;
  }

  killLocalServer() {
    if (this.devServer) {
      this.devServer.kill();
      return true;
    }
    return false;
  }

  openBrowserView(
    url = APP_URL,
    { enableDevTools, boundaries, autoResize } = {
      boundaries: getAppViewBounds(this.screenSize),
      enableDevTools: false,
      autoResize: { width: true, height: true }
    }
  ) {
    if (!this.appView) {
      this.appView = new BrowserView({
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: resolve(join(__dirname, "preload-view.js")),
          devTools: enableDevTools
        }
      });
      this.appView.setAutoResize(autoResize);
      this.appView.webContents.loadURL(url).catch(e => console.error(e));
    }
    this.window?.setBrowserView(this.appView);
    this.appView.setBounds(boundaries);
    // Show devtools for the embedded app process
    // view.webContents.openDevTools({mode: 'undocked'});
  }

  openDevToolsAppView() {
    if (this.devServer && this.appView) {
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
    if (this.devServer && this.appView) {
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
      this.window?.setBounds(getSidecarBounds(this.screenSize), true);
    } else {
      this.isWindowHidden = true;
      this.window?.setBounds(getClosedSidecarBounds(this.screenSize), true);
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
    if (!this.googleClientManager) {
      this.googleClientManager = ManagersContainer.getGoogleClientManager();
    }
    if (!this.googleAuthWindow) {
      this.googleAuthWindow = new BrowserView({
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES
        }
      });
      try {
        const authUrl = await this.googleClientManager.getAuthUrl();
        authUrl && this.googleAuthWindow.webContents.loadURL(authUrl);
        this.window?.setBrowserView(this.googleAuthWindow);
        this.googleAuthWindow.setBounds(getBrowserViewBounds(this.screenSize));
        if (
          !process.env.GOOGLE_CLIENT_ID ||
          !process.env.GOOGLE_CLIENT_SECRET
        ) {
          throw new Error("Environment variables not set, see README");
        }
      } catch (error) {
        console.error(error);
      }
      const getTokens = (authRedirectUri: string) =>
        this.googleClientManager?.getTokens(authRedirectUri);
      const fetchPersonData = () => this.googleClientManager?.fetchPersonData();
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
  }

  destroy() {
    this.window.destroy();
  }
}
