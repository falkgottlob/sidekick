import { app, BrowserWindow, net } from "electron";
import { sumArray } from "bluejay";
import { getAuthUrl, getOAuthClient, getToken } from "../server";

let mainWindow: Electron.BrowserWindow | null;
let authWindow: Electron.BrowserWindow | null;

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);
console.log("PROCESS ENV", process.env.EXAMPLE_KEY);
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
    mainWindow.loadFile("src/index.html");
  }
};

app.on("ready", createWindow);

app.on("window-all-closed", function () {
  if (process.platform != "darwin") {
    app.quit();
  }
});

app.whenReady().then(() => {
  const oAuthClient = getOAuthClient();
  const authUrl = getAuthUrl(oAuthClient);

  const queryParams = new URL(authUrl).searchParams;
  console.log("queryParams", queryParams);

  const code = queryParams.get("code");
  console.log("getAuthenticatedClient -> code", code);

  let authWindow = new BrowserWindow({
    width: 800,
    height: 600,
    show: false,
    webPreferences: {
      nodeIntegration: false
    }
  });

  authWindow.webContents.loadURL(authUrl);
  authWindow.show();

  authWindow.on("closed", function () {
    authWindow.destroy();
  });
  // const request = net.request("https://127.0.0.1:7000");
  // request.on("response", response => {
  //   console.log("###############");
  //   console.log(response);
  //   console.log(`HEADERS: ${response.headers.toString()}`);
  //   response.on("data", chunk => {
  //     console.log(typeof chunk);
  //     console.log(chunk.toString());
  //   });
  // });

  authWindow.webContents.on(
    "did-redirect-navigation",
    async function (event, authUrl) {
      console.log("*********--AFTER REDIRECT--**********");
      console.log(authUrl);
      const qs = new URL(authUrl).searchParams;
      console.log("qs", qs);
      const code = qs.get("code");
      console.log("getAuthenticatedClient -> code", code);
      // event.preventDefault();
      authWindow.webContents.openDevTools();
      const token = await getToken(oAuthClient, code).then(
        data => {
          console.log("data", data);
          authWindow.hide();
          mainWindow?.show();
        },
        e => {
          console.error(`error: ${e}`);
        }
      );
      console.log("token", token);
      // request.end();
    }
  );
});
