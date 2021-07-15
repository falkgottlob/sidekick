import {
  app,
  BrowserWindow,
  BrowserView,
  ipcMain,
  Notification
} from "electron";
import * as path from "path";
import { sumArray } from "bluejay";
import {
  getAuthUrl,
  getOAuthClient,
  getToken,
  authRequestUrl
} from "./googleAuth";

let mainWindow: Electron.BrowserWindow | null;
export let authWindow: Electron.BrowserWindow | null;

let view: Electron.BrowserView | null;
let isExtended = false;

let messagesCounter = 0;
const sidebarWidth = 360;
const sidebarHeight = 800;
const extendedWidth = 1200;
const defaultWebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
  sandbox: true
};

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);
const oAuthClient = getOAuthClient();
const authUrl = getAuthUrl(oAuthClient);

const createWindow = (): void => {
  mainWindow = new BrowserWindow({
    width: sidebarWidth,
    height: sidebarHeight,
    webPreferences: {
      ...defaultWebPreferences,
      preload: path.resolve(path.join(__dirname, "preload-window.js")),
      devTools: process.env.NODE_ENV !== "production"
    }
  });
  if (process.env.NODE_ENV === "development") {
    mainWindow.loadURL("http://localhost:9000");
    // mainWindow.webContents.openDevTools();
    mainWindow.loadURL("http://localhost:9000");

    // Show Sidecar app at the left side of the window
    // win.loadURL("https://sidecar.dev.aks.commure.com/smart/sidecar");
    // win.loadURL("https://fend.local.commure.com:3030/smart/sidecar");

    // Show devtools for the window Renderer process
    // win.webContents.openDevTools({mode: 'undocked'});
  } else {
    mainWindow.loadURL(`file://${path.join(__dirname, "../dist/index.html")}`);
  }
};

const toggleView = (): void => {
  if (isExtended) {
    isExtended = false;
    mainWindow?.setBounds({ width: sidebarWidth });
    mainWindow?.setBrowserView(null);
  } else {
    isExtended = true;
    mainWindow?.setBounds({ width: extendedWidth }, true);
    // Local dummy React app
    openBrowserView("http://localhost:3000");
    // openBrowserView('https://commure.com/');
  }
};

const openBrowserView = (url: string) => {
  if (!view) {
    view = new BrowserView({
      webPreferences: {
        ...defaultWebPreferences,
        preload: path.resolve(path.join(__dirname, "preload-view.js"))
      }
    });
    view.setAutoResize({ width: true, height: true });
    view.webContents.loadURL(url);
  }
  mainWindow?.setBrowserView(view);
  view.setBounds({
    x: sidebarWidth,
    y: 0,
    width: (mainWindow?.getBounds().width || extendedWidth) - sidebarWidth,
    height: mainWindow?.getBounds().height || sidebarHeight
  });
  // Show devtools for the enmbedded app process
  // view.webContents.openDevTools({mode: 'undocked'});
  mainWindow?.center();
};

app.on("ready", createWindow);

ipcMain.on("ping", (_, appName, message) => {
  console.log("Ping From: ", appName, " - ", message);
});

ipcMain.on("show-notification", (_, appName, message) => {
  const notification = {
    title: `${appName} Notification`,
    body: message
  };
  new Notification(notification).show();
});

ipcMain.on("send-message", (_, message) => {
  console.log("Sending sidecar message: ", message);
  messagesCounter++;
  view?.webContents.send("main-event", `${message} - ${messagesCounter}`);
});

ipcMain.on("toggle-view", () => {
  toggleView();
});

app.on("window-all-closed", function () {
  if (process.platform != "darwin") {
    app.quit();
  }
});
app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

const createAuthWindow = (): void => {
  authWindow = new BrowserWindow({
    width: 800,
    height: 600,
    show: false
  });

  authWindow.webContents.loadURL(authUrl);

  authWindow.on("closed", function () {
    authWindow?.destroy();
  });
};

app.whenReady().then(() => {
  createAuthWindow();
  authWindow?.show();
  // Before redirect
  // authWindow?.webContents.on("did-start-navigation", function (event, authUrl) {
  //   const queryParams = new URL(authUrl).searchParams;
  //   const code = queryParams.get("code");
  //   console.log("getAuthenticatedClient -> code", code);
  // });
  // Redirect event
  // authWindow?.webContents.on("will-redirect", function (event, authUrl) {
  //   const queryParams = new URL(authUrl).searchParams;
  //   const code = queryParams.get("code");
  //   console.log("getAuthenticatedClient -> code", code);
  // });
  // After redirect
  authWindow?.webContents.on(
    "did-redirect-navigation",
    async function (event, authUrl) {
      const queryParams = new URL(authUrl).searchParams;
      const code = queryParams.get("code");
      console.log("getAuthenticatedClient -> code", code);
      if (code) {
        await getToken(oAuthClient, code).catch(e => {
          console.log(e);
        });
      }
    }
  );
});

// NOTE: what I think we can do something like if we are able to use electron in react (I think we need babel for that)
// const authWithGoogle = async () => {
//   if (app.isReady()) {
//     createAuthWindow();
//     authWindow?.webContents.on(
//       "did-redirect-navigation",
//       async function (event, authUrl) {
//         const qs = new URL(authUrl).searchParams;
//         console.log("qs", qs);
//         const code = qs.get("code");
//         await getToken(oAuthClient, code)
//         return true;
//       }
//     );
//   } else {
//     return false;
//   }
// };

// ipcMain.handle("google-auth", async () => {
//   authWindow?.show();
//   const result: boolean | undefined = await authWithGoogle();
//   return result;
// });
