import { app, BrowserWindow, ipcMain, Notification } from "electron";
import { sumArray } from "bluejay";
import { getAuthUrl, getOAuthClient, getToken } from "./googleAuth";

let mainWindow: Electron.BrowserWindow | null;
let authWindow: Electron.BrowserWindow | null;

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
import WindowManager from "./window-manager";

const windowManager = new WindowManager();

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);

const createWindow = (): void => {
  windowManager.initializeWindow();
};

app.on("ready", createWindow);

ipcMain.on("ping", (_, appName, message) =>
  console.log("Ping From: ", appName, " - ", message)
);

ipcMain.on("show-notification", (_, appName, message) => {
  const notification = {
    title: `${appName} Notification`,
    body: message
  };
  new Notification(notification).show();
});

ipcMain.on("send-message", (_, message) =>
  windowManager?.sendMessageToApp(message)
);

ipcMain.on("toggle-view", () => windowManager?.toggleAppView());

app.on("window-all-closed", function () {
  if (process.platform != "darwin") {
    app.quit();
  }
});
app.on("activate", () => {
  // On macOS it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

const createAuthWindow = async () => {
  authWindow = new BrowserWindow({
    width: 800,
    height: 600,
    show: false
  });

  const oAuthClient = getOAuthClient();
  const codeChallenge = await oAuthClient.generateCodeVerifierAsync();
  const authUrl = getAuthUrl(oAuthClient, codeChallenge);

  authWindow.webContents.loadURL(authUrl);

  authWindow.on("closed", function () {
    authWindow?.destroy();
  });

  authWindow.webContents.on(
    "did-redirect-navigation",
    async function (event, authUrl) {
      const queryParams = new URL(authUrl).searchParams;
      const code = queryParams.get("code");
      console.log("getAuthenticatedClient -> code", code);
      if (code) {
        await getToken(oAuthClient, codeChallenge, code).catch(e => {
          console.log(e);
        });
      }
    }
  );

  authWindow.show();
};

app.whenReady().then(() => {
  createAuthWindow();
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
