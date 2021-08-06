import { BrowserView, BrowserWindow, screen, Size } from "electron";
import * as path from "path";

import {
  APP_URL,
  DEFAULT_WEB_PREFERENCES,
  SIDECAR_BACKGROUND_COLOR,
  SIDECAR_URL
} from "./constants";
import {
  getAppViewBounds,
  getSidecarBounds,
  getSidecarExtendedBounds
} from "./helpers";

export default class WindowManager {
  private window: BrowserWindow | undefined;
  private appView: BrowserView | undefined;
  private isAppViewOpened = false;
  private isWindowHidden = false;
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
        backgroundColor: SIDECAR_BACKGROUND_COLOR,
        alwaysOnTop: true,
        resizable: false,
        frame: false,
        roundedCorners: false
      });
      if (process.env.NODE_ENV === "development") {
        this.window.loadURL(SIDECAR_URL);
        // Show devtools for main window
        // this.window.webContents.openDevTools({ mode: "undocked" });
      } else {
        this.window.loadURL(
          `file://${path.join(__dirname, "../dist/index.html")}`
        );
      }
    }
  }

  toggleWindowVisibility() {
    if (process.platform === "darwin") {
      this.toggleVisibilityOnMac();
    } else {
      this.toggleVisibilityOnWindows();
    }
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
    } else {
      this.clearAppView();
      this.isWindowHidden = true;
      this.window?.hide();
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
}
