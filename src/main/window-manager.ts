import { BrowserView, BrowserWindow, screen, Size } from "electron";
import * as path from "path";
import Store from "electron-store";
import { ChildProcessWithoutNullStreams, spawn } from "child_process";

import {
  APP_URL,
  DEFAULT_WEB_PREFERENCES,
  IS_AUTHENTICATED,
  INACTIVE_TIME,
  REACT_STORE,
  SIDECAR_BACKGROUND_COLOR,
  SIDEKICK_DEV_USER_INFO,
  SIDECAR_URL,
  USER_INFO,
  TOKEN_EXPIRY
} from "./constants";
import {
  getAppViewBounds,
  getClosedSidecarBounds,
  getSidecarBounds,
  getBrowserViewBounds,
  shouldForceLogout,
  shouldRefreshTokens
} from "./helpers";
import { GoogleClientManager } from "./googleAuth/googleAuth";
import { ElectronStoreValue, EventToApp, ReactStore } from "@/renderer/types";

export class WindowManager {
  private window?: BrowserWindow;
  private appView?: BrowserView;
  private googleAuthWindow?: BrowserView;
  private googleClientManager?: GoogleClientManager;
  private devServer: ChildProcessWithoutNullStreams | undefined;
  private isWindowHidden = true;
  _screenSize?: Size;
  private store?: Store;

  constructor() {
    this.store = new Store({ watch: true });
    if (process.env.NODE_ENV === "development") {
      this.store?.set(`${REACT_STORE}.${USER_INFO}`, SIDEKICK_DEV_USER_INFO);
      this.store?.set(`${REACT_STORE}.${IS_AUTHENTICATED}`, true);
    } else {
      this.store.set(`${REACT_STORE}.${IS_AUTHENTICATED}`, false);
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
        const notifyReact = (newValue: ElectronStoreValue) => {
          this.window?.webContents.send("updateStore", newValue);
        };
        this.store?.onDidChange(REACT_STORE, newValue => {
          notifyReact(newValue as ElectronStoreValue);
        });
      });

      this.window.on("focus", () => {
        const inactiveTime = this.store?.get(INACTIVE_TIME) as string;
        const tokenExpiry = this.store?.get(TOKEN_EXPIRY) as string;
        if (shouldForceLogout(inactiveTime)) {
          this.logout().catch(e => console.error(e));
        }
        if (shouldRefreshTokens(tokenExpiry)) {
          this.googleClientManager?.refreshTokens();
        }
      });

      this.window.on("blur", () => {
        this.store?.set(INACTIVE_TIME, new Date());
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

  async logout() {
    if (await this.googleClientManager?.clearAuthCredentials()) {
      this.store?.set(`${REACT_STORE}.${IS_AUTHENTICATED}`, false);
      this.googleClientManager = undefined;
      this.clearStore();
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

  setStoreValue(key: string, value: ElectronStoreValue) {
    this.store?.set(key, value);
  }

  setReactStoreValue(key: string, value: ElectronStoreValue) {
    const reactStoreKey = `${REACT_STORE}.${key}`;
    this.store?.set(reactStoreKey, value);
  }

  getReactStore(): ReactStore {
    return this.store?.get(REACT_STORE) as ReactStore;
  }

  clearStore() {
    return this.store?.clear();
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
          preload: path.resolve(path.join(__dirname, "preload-view.js")),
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
        console.error;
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
            console.error;
          }
        }
      );
    }
  }
}
