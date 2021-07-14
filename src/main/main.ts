import { app, BrowserWindow } from "electron";
import { sumArray } from "bluejay";
import startAuthRequest, { getNewURL, getClient, getToken } from "../server";

let win: Electron.BrowserWindow | null;

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);

const createWindow = (): void => {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      devTools: process.env.NODE_ENV !== "production"
    }
  });
  // win.webContents.on("new-window", function (event, url) {
  //   //event.preventDefault();
  //   //shell.openExternal(url);
  //   const win = new BrowserWindow({ show: false });
  //   win.once("ready-to-show", () => win.show());
  //   win.loadURL(url);
  //   event.newGuest = win;
  // });
  if (process.env.NODE_ENV === "development") {
    win.loadURL("http://localhost:9000");
    win.webContents.openDevTools();
  } else {
    win.loadFile("src/index.html");
  }
};

app.on("ready", createWindow);

app.on("window-all-closed", function () {
  if (process.platform != "darwin") {
    app.quit();
  }
});

app.whenReady().then(() => {
  // const request = net.request("https://127.0.0.1:7000");
  const oAuthClient = getClient();
  const newUrl = getNewURL(oAuthClient);

  const qs = new URL(newUrl).searchParams;
  console.log("qs", qs);
  const code = qs.get("code");
  console.log("getAuthenticatedClient -> code", code);
  let view = new BrowserWindow({
    width: 800,
    height: 600,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      webSecurity: false,
      sandbox: false
    }
  });

  view.webContents.loadURL(newUrl);
  view.show();
  view.webContents.on("will-navigate", function (event, newUrl) {
    console.log("IN VIEW WEB CONTENTS WILL NAVIGATE");
    console.log(newUrl);
    // More complex code to handle tokens goes here
  });

  view.on("closed", function () {
    view.destroy();
  });
  // view.webContents.setWindowOpenHandler(({ url }) => {
  //   if (url.startsWith("https://127.0.0.1:7000")) {
  //     return { action: "allow" };
  //   }
  //   return { action: "deny" };
  // });
  // const filter = {
  //   urls: ["https://127.0.0.1:7000" + "*"]
  // };
  // session.defaultSession.webRequest.onBeforeRequest(
  //   filter,
  //   function (details, callback) {
  //     const url = details.url;
  //     console.log("url", url);
  //     // process the callback url and get any param you need

  //     // don't forget to let the request proceed
  //     callback({
  //       cancel: false
  //     });
  //   }
  // );
  // 'will-navigate' is an event emitted when the window.location changes
  // newUrl should contain the tokens you need

  //REDIRECT NO NAVIGATE
  // view.webContents.on("will-navigate", function (event, newUrl) {
  //   console.log("*********--NEW URL COMIN IN HOT--**********");
  //   console.log(newUrl);

  //   // More complex code to handle tokens goes here
  // });
  // const request = net.request("https://127.0.0.1:7000");
  // request.on("response", response => {
  //   console.log("###############");
  //   console.log(response);
  //   console.log(`HEADERS: ${response.headers.toString()}`);
  //   response.on("data", chunk => {
  //     console.log(typeof chunk);
  //     console.log(chunk.toString());
  //   });

  //   console.log("###############");
  // });
  // request.on("error", (error: any) => {
  //   console.log(`ERROR:`, error);
  // });

  // view.webContents.on("did-start-navigation", function (event, newUrl) {
  //   console.log("*********--BEEFOREEEE REDIRECT COMIN IN HOT--**********");
  //   console.log(newUrl);
  //   const qs = new URL(newUrl).searchParams;
  //   console.log("qs", qs);
  //   const code = qs.get("code");
  //   console.log("getAuthenticatedClient -> code", code);
  // });
  // view.webContents.on("will-redirect", async function (event, newUrl) {
  //   console.log("*********--NEW REDIRECT COMIN IN HOT--**********");
  //   console.log(newUrl);
  //   const qs = new URL(newUrl).searchParams;
  //   console.log("qs", qs);
  //   const code = qs.get("code");
  //   console.log("getAuthenticatedClient -> code", code);
  //   // event.preventDefault();
  //   // More complex code to handle tokens goes here
  //   const token = await getToken(oAuthClient, code);
  //   console.log("token", token);
  // });

  view.webContents.on(
    "did-redirect-navigation",
    async function (event, newUrl) {
      console.log("*********--AFTERRRR REDIRECT COMIN IN HOT--**********");
      console.log(newUrl);
      const qs = new URL(newUrl).searchParams;
      console.log("qs", qs);
      const code = qs.get("code");
      console.log("getAuthenticatedClient -> code", code);
      // event.preventDefault();
      // More complex code to handle tokens goes here
      view.webContents.openDevTools();

      const token = await getToken(oAuthClient, code).then(
        data => {
          console.log("data", data);
          // here `data` is an array of row objects
        },
        e => {
          console.error(`Database error: ${e}`);
        }
      );
      console.log("token", token);
    }
  );
  // const filter = {
  //   urls: ["https://127.0.0.1:7000" + "*"]
  // };
  // session.defaultSession.webRequest.onBeforeRequest(
  //   filter,
  //   function (details, callback) {
  //     const url = details.url;
  //     console.log("url", url);
  //     // process the callback url and get any param you need

  //     // don't forget to let the request proceed
  //     callback({
  //       cancel: false
  //     });
  //   }
  // );

  // request.end();
});
