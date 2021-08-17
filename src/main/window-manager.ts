import { BrowserView, BrowserWindow, screen, Size } from "electron";
import * as path from "path";
import Store from "electron-store";
import { ChildProcessWithoutNullStreams, spawn } from "child_process";

import {
  APP_URL,
  DEFAULT_WEB_PREFERENCES,
  SIDECAR_BACKGROUND_COLOR,
  SIDECAR_URL,
  SIDEKICK_DEV_USERINFO
} from "./constants";
import {
  getAppViewBounds,
  getClosedSidecarBounds,
  getSidecarBounds,
  getSidecarExtendedBounds,
  getBrowserViewBounds,
  shouldForceLogout,
  shouldRefreshTokens
} from "./helpers";
import { GoogleClientManager } from "./googleAuth/googleAuth";
import {
  ElectronStore,
  ElectronStoreValue,
  EventToApp
} from "@/renderer/types";

export class WindowManager {
  private window?: BrowserWindow;
  private appView?: BrowserView;
  private googleAuthWindow?: BrowserView;
  private googleClientManager?: GoogleClientManager;
  private devServer: ChildProcessWithoutNullStreams | undefined;
  private isAppViewOpened = false;
  private isWindowHidden = true;
  _screenSize?: Size;
  private store?: Store;

  constructor() {
    this.store = new Store({ watch: true });
    if (process.env.NODE_ENV === "development") {
      this.store?.set("userInfo", SIDEKICK_DEV_USERINFO);
      this.store?.set("isAuthenticated", true);
      return;
    } else {
      this.store.set("isAuthenticated", false);
    }
  }

  get screenSize() {
    this._screenSize ??= screen.getPrimaryDisplay().workAreaSize;
    return this._screenSize;
  }

  initializeWindow() {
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
          preload: path.resolve(path.join(__dirname, "preload-window.js")),
          devTools: process.env.NODE_ENV !== "production"
        },
        backgroundColor: SIDECAR_BACKGROUND_COLOR,
        alwaysOnTop: true,
        resizable: false,
        frame: false,
        roundedCorners: false
      });
      this.window.once("ready-to-show", () => {
        const updateStore = (value: ElectronStoreValue | undefined) =>
          this.window?.webContents.send("updateStore", value);
        this.store?.onDidAnyChange(function (newValue) {
          updateStore(newValue);
        });
      });

      this.window.on("focus", () => {
        const inactiveTime: string = this.store?.get("inactiveTime") as string;
        const tokenExpiry = this.store?.get("tokenExpiry") as string;
        if (shouldForceLogout(inactiveTime)) {
          this.logout();
        }
        if (shouldRefreshTokens(tokenExpiry)) {
          this.googleClientManager?.refreshTokens();
        }
      });

      this.window.on("blur", () => {
        this.store?.set("inactiveTime", new Date());
      });

      if (process.env.NODE_ENV === "development") {
        this.window.loadURL(SIDECAR_URL).catch(e => console.error(e));
        // Show devtools for main window
        this.window.webContents.openDevTools({ mode: "undocked" });
      } else {
        this.window
          .loadURL(`file://${path.join(__dirname, "../dist/index.html")}`)
          .catch(e => console.error(e));
      }
    }

    // Enables smooth window expansion from the right of the screen on Mac
    if (process.platform === "darwin") {
      setTimeout(() => this.toggleWindowVisibility(), 0);
    }
  }

  logout() {
    this.store?.set("isAuthenticated", false);
    this.googleClientManager?.clearAuthCredentials();
    this.googleClientManager = undefined;
    this.clearStore();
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

  sendUpdatedStore(key: string, value: ElectronStoreValue) {
    this.store?.set(key, value);
  }

  getEntireStore(): ElectronStore | unknown {
    return this.store?.store;
  }

  clearStore() {
    return this.store?.clear();
  }

  toggleAppView() {
    if (this.isAppViewOpened) {
      this.isAppViewOpened = false;
      this.window?.setBrowserView(null);
      this.window?.setBounds(getSidecarBounds(this.screenSize), true);
    } else {
      this.isAppViewOpened = true;
      this.window?.setBounds(getSidecarExtendedBounds(this.screenSize), true);
      this.openBrowserView();
    }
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
    { enableDevTools, boundaries } = {
      boundaries: getAppViewBounds(this.screenSize),
      enableDevTools: false
    }
  ) {
    if (!this.appView) {
      this.appView = new BrowserView({
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: path.resolve(path.join(__dirname, "preload-view.js")),
          devTools: enableDevTools
        }
      });
      this.appView.setAutoResize({ width: true, height: true });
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

  private toggleVisibilityOnMac() {
    if (this.isWindowHidden) {
      this.isWindowHidden = false;
      this.window?.show();
      this.window?.setResizable(true);
      this.window?.setBounds(getSidecarBounds(this.screenSize), true);
    } else {
      this.clearAppView();
      this.isWindowHidden = true;
      this.window?.setResizable(true);
      this.window?.setBounds(getClosedSidecarBounds(this.screenSize), true);
      setTimeout(() => {
        this.window?.hide();
      }, 100);
    }
  }

  private toggleVisibilityOnWindows() {
    if (!this.window?.isMinimized()) {
      this.clearAppView();
      this.window?.minimize();
    } else {
      this.window?.restore();
    }
  }

  private clearAppView() {
    this.isAppViewOpened = false;
    this.window?.setBrowserView(null);
  }
  clearGoogleAuthWindow() {
    this.googleAuthWindow = undefined;
  }

  async createGoogleAuthView() {
    if (!this.googleClientManager) {
      this.googleClientManager = new GoogleClientManager();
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
        console.log(error);
      }
      const getTokens = (authRedirectUri: string) =>
        this.googleClientManager?.getTokens(authRedirectUri);
      const fetchPersonData = () => this.googleClientManager?.fetchPersonData();
      this.googleAuthWindow.webContents.on(
        "did-redirect-navigation",
        async function (_, authRedirectUri) {
          try {
            await getTokens(authRedirectUri);
            await fetchPersonData();
          } catch (error) {
            console.log(error);
          }
        }
      );
    }
  }
}
