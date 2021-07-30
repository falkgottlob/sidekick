import { BrowserView, BrowserWindow } from "electron";
import { getToken, getAuthUrl, getOAuthClient } from "./googleAuth";
import { initiateAppSwitch } from "./main";
import * as path from "path";
import { IpcMainEvent } from "electron/main";

const defaultWebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true
};
const SIDECAR_WIDTH = 360;
const SIDECAR_HEIGHT = 800;
const EXTENDED_WIDTH = 1200;

export const SIDECAR_URL = "http://localhost:9000";
const APP_URL = "http://localhost:3000";

export default class WindowManager {
  private window: BrowserWindow | undefined;
  private googleAuthWindow: BrowserWindow | undefined;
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
  switchMainView() {
    this.window?.show();
    this.googleAuthWindow?.hide();
  }
  sendMessageToApp(message: string) {
    this.appView?.webContents.send("main-event", message);
  }
  launchDocumentLink(_: IpcMainEvent, documentLink: string) {
    const documentView = new BrowserWindow({
      webPreferences: {
        ...defaultWebPreferences
      }
    });
    documentView.setBounds({ x: 0, y: 0, width: 800, height: 800 });
    documentView.webContents.loadURL(documentLink);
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

  createGoogleAuthWindow = async () => {
    this.googleAuthWindow = new BrowserWindow({
      width: SIDECAR_WIDTH,
      height: SIDECAR_HEIGHT
    });
    this.window?.hide();

    const oAuthClient = getOAuthClient();
    const codeChallenge = await oAuthClient.generateCodeVerifierAsync();
    const authUrl = getAuthUrl(oAuthClient, codeChallenge);

    this.googleAuthWindow.webContents.loadURL(authUrl);

    this.googleAuthWindow.webContents.on(
      "did-redirect-navigation",
      async function (event, authUrl) {
        const queryParams = new URL(authUrl).searchParams;
        const code = queryParams.get("code");
        if (code) {
          await getToken(oAuthClient, codeChallenge, code)
            .catch(e => {
              console.log(e);
            })
            .then(() => {
              initiateAppSwitch();
              // TODO: store token in openChannel
            });
        }
      }
    );
  };
}
