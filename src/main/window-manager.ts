import { BrowserView, BrowserWindow, screen, Size } from "electron";
import * as path from "path";
import fetch from "node-fetch";

import {
  APP_URL,
  DEFAULT_WEB_PREFERENCES,
  SIDECAR_BACKGROUND_COLOR,
  SIDECAR_URL
} from "./constants";
import {
  getAppViewBounds,
  getClosedSidecarBounds,
  getSidecarBounds,
  getSidecarExtendedBounds,
  getBrowserViewBounds
} from "./helpers";
import GoogleClientManager from "./googleAuth/googleAuth";

import { DisplayUserInfo } from "@/renderer/types";

export default class WindowManager {
  private window: BrowserWindow | undefined;
  private appView: BrowserView | undefined;
  private googleAuthWindow: BrowserView | undefined;
  private isAppViewOpened = false;
  private isWindowHidden = true;
  _screenSize: Size | undefined;

  constructor() {}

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
      if (process.env.NODE_ENV === "development") {
        this.window.loadURL(SIDECAR_URL);
        // Show devtools for main window
        this.window.webContents.openDevTools({ mode: "undocked" });
      } else {
        this.window.loadURL(
          `file://${path.join(__dirname, "../dist/index.html")}`
        );
      }
    }

    // Enables smooth window expansion from the right of the screen on Mac
    if (process.platform == "darwin") {
      setTimeout(() => this.toggleWindowVisibility(), 0);
    }
  }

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
  sendRouteToRedirect(route: string) {
    this.window?.webContents.send("redirect-route", route);
  }

  sendUserInfo(userInfo: DisplayUserInfo) {
    this.window?.webContents.send("user-information", userInfo);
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
  sendMessageToApp(message: string) {
    this.appView?.webContents.send("main-event", message);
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

  private openBrowserView() {
    if (!this.appView) {
      this.appView = new BrowserView({
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: path.resolve(path.join(__dirname, "preload-view.js"))
        }
      });
      this.appView.setAutoResize({ width: true, height: true });
      this.appView.webContents.loadURL(APP_URL);
    }
    this.window?.setBrowserView(this.appView);
    this.appView.setBounds(getAppViewBounds(this.screenSize));
    // Show devtools for the enmbedded app process
    // view.webContents.openDevTools({mode: 'undocked'});
  }

  async createGoogleAuthView() {
    const response = await fetch(
      "https://client-api.openchannel.io/auth/csrf",
      {
        method: "get",
        headers: { Origin: "https://sam-test.local.commure.com" }
      }
    );
    const CSRFtoken = await response.headers?.get("x-csrf-token");
    console.log(CSRFtoken);

    const googleClientManager = new GoogleClientManager();
    if (!this.googleAuthWindow) {
      this.googleAuthWindow = new BrowserView({
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES
        }
      });
      try {
        const authUrl = await googleClientManager!.getAuthUrl();
        authUrl && this.googleAuthWindow.webContents.loadURL(authUrl);
        this.window?.setBrowserView(this.googleAuthWindow);
        this.googleAuthWindow.setBounds(getBrowserViewBounds(this.screenSize));
      } catch (error) {
        console.log(error);
      }
      this.googleAuthWindow.webContents.on(
        "did-redirect-navigation",
        async function (_, authRedirectUri) {
          try {
            await googleClientManager?.getTokens(authRedirectUri, CSRFtoken);
            await googleClientManager?.fetchPersonData();
          } catch (error) {
            console.log(error);
          }
        }
      );
    }
  }
}
