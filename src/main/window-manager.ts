import { BrowserView, BrowserWindow } from "electron";
import { SIDECAR_URL, SIDECAR_WIDTH, SIDECAR_HEIGHT } from "./constants";
import * as path from "path";

const defaultWebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true
};

const EXTENDED_WIDTH = 1200;

const APP_URL = "http://localhost:3000";

export default class WindowManager {
  private window: BrowserWindow | undefined;
  private appView: BrowserView | undefined;
  private isAppViewOpened = false;

  constructor() {}

  initializeWindow() {
    if (this.window && !this.window.isVisible) {
      this.window.close();
      this.window = undefined;
    }
    if (!this.window) {
      this.window = new BrowserWindow({
        width: SIDECAR_WIDTH,
        height: SIDECAR_HEIGHT,
        webPreferences: {
          ...defaultWebPreferences,
          preload: path.resolve(path.join(__dirname, "preload-window.js")),
          devTools: process.env.NODE_ENV !== "production"
        }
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
  hideMainWindow() {
    this.window?.hide();
  }
  showMainWindow() {
    this.window?.show();
  }
  toggleAppView() {
    if (this.isAppViewOpened) {
      this.isAppViewOpened = false;
      this.window?.setBounds({ width: SIDECAR_WIDTH });
      this.window?.setBrowserView(null);
    } else {
      this.isAppViewOpened = true;
      this.window?.setBounds({ width: EXTENDED_WIDTH }, true);
      this.openBrowserView();
    }
  }
  sendMessageToApp(message: string) {
    this.appView?.webContents.send("main-event", message);
  }

  private openBrowserView() {
    if (!this.appView) {
      this.appView = new BrowserView({
        webPreferences: {
          ...defaultWebPreferences,
          preload: path.resolve(path.join(__dirname, "preload-view.js"))
        }
      });
      this.appView.setAutoResize({ width: true, height: true });
      this.appView.webContents.loadURL(APP_URL);
    }
    this.window?.setBrowserView(this.appView);
    this.appView.setBounds({
      x: SIDECAR_WIDTH,
      y: 0,
      width: (this.window?.getBounds().width || EXTENDED_WIDTH) - SIDECAR_WIDTH,
      height: this.window?.getBounds().height || SIDECAR_HEIGHT
    });
    // Show devtools for the enmbedded app process
    // view.webContents.openDevTools({mode: 'undocked'});
    this.window?.center();
  }
}
