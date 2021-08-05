import { BrowserView, BrowserWindow, screen, Size } from "electron";
import * as path from "path";

import { APP_URL, DEFAULT_WEB_PREFERENCES, SIDECAR_URL } from "./constants";
import {
  getAppViewBounds,
  getSidecarBounds,
  getSidecarExtendedBounds,
  getBrowserViewBounds
} from "./helpers";
import GoogleClientManager from "./googleAuth";

export default class WindowManager {
  private window: BrowserWindow | undefined;
  private appView: BrowserView | undefined;
  private googleAuthWindow: BrowserView | undefined;
  private isAppViewOpened = false;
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
      this.window = new BrowserWindow({
        ...getSidecarBounds(this.screenSize),
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: path.resolve(path.join(__dirname, "preload-window.js")),
          devTools: process.env.NODE_ENV !== "production"
        },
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
  }
  //create BrowserView in window-manager to have access
  removeSetBrowserView() {
    this.window?.setBrowserView(null);
  }
  sendRouteToRedirect(route: string) {
    this.window?.webContents.send("redirect-route", route);
  }

  toggleAppView() {
    if (this.isAppViewOpened) {
      this.isAppViewOpened = false;
      this.window?.setBounds(getSidecarBounds(this.screenSize), true);
      this.window?.setBrowserView(null);
    } else {
      this.isAppViewOpened = true;
      this.window?.setBounds(getSidecarExtendedBounds(this.screenSize), true);
      this.openBrowserView();
    }
  }
  sendMessageToApp(message: string) {
    this.appView?.webContents.send("redirect-route", message);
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
      } catch (error) {
        console.log(error);
      }
      this.window?.setBrowserView(this.googleAuthWindow);
      this.googleAuthWindow.setBounds(getBrowserViewBounds(this.screenSize));

      this.googleAuthWindow.webContents.on(
        "did-redirect-navigation",
        async function (_, authRedirectUri) {
          try {
            await googleClientManager?.getTokens(authRedirectUri);
          } catch (error) {
            console.log(error);
          }
        }
      );
    }
  }
}
