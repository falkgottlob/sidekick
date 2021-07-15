import { app, BrowserWindow } from "electron";
import { sumArray } from "bluejay";
import { getAuthUrl, getOAuthClient, getToken } from "./googleAuth";
import * as path from "path";

let mainWindow: Electron.BrowserWindow | null;
export let authWindow: Electron.BrowserWindow | null;

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);
const oAuthClient = getOAuthClient();
const authUrl = getAuthUrl(oAuthClient);

const createWindow = (): void => {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    show: false,
    webPreferences: {
      devTools: process.env.NODE_ENV !== "production"
    }
  });
  if (process.env.NODE_ENV === "development") {
    mainWindow.loadURL("http://localhost:9000");
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadURL(`file://${path.join(__dirname, "../dist/index.html")}`);
  }
};

app.on("ready", createWindow);

app.on("window-all-closed", function () {
  if (process.platform != "darwin") {
    app.quit();
  }
});

const createAuthWindow = (): void => {
  const queryParams = new URL(authUrl).searchParams;
  console.log("queryParams", queryParams);

  const code = queryParams.get("code");
  console.log("getAuthenticatedClient -> code", code);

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

// NOTE: what I think we can do if we are able to use electron in react (I think we need babel for that)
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
