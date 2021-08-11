import {
  app,
  ipcMain,
  Notification,
  autoUpdater,
  shell,
  dialog
} from "electron";
import dotenv from "dotenv";
import Store from "electron-store";
import { sumArray } from "bluejay";

import WindowManager from "./window-manager";
import { SidekickApplicationUpdater } from "./autoupdate";
import { SIDEKICK_UPDATE_URL } from "./constants";
import { registerTray } from "./tray";
import { DisplayUserInfo } from "@/renderer/types";

const store = new Store();

dotenv.config(); //Load environment variables at root

const windowManager = new WindowManager();

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);

const createWindow = (): void => {
  windowManager.initializeWindow();
};

const toggleWindowVisibility = () => {
  windowManager.toggleWindowVisibility();
};

app.on("ready", () => {
  createWindow();
  // Wait until app is ready making sure constant in App has been updated
  // And make sure it's not running in dev
  // If you get a code sign error on startup then autoUpdater is running and it is highly
  // advised that it does not run in development mode
  if (app.isPackaged) {
    new SidekickApplicationUpdater(SIDEKICK_UPDATE_URL, autoUpdater);
  }
  registerTray(toggleWindowVisibility);
});

app.on("window-all-closed", (event: Event) => {
  event.preventDefault();
});

app.on("activate", toggleWindowVisibility);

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

ipcMain.on("open-app-view", () => windowManager?.toggleAppView());

ipcMain.on("openGoogleAuthWindow", () => {
  windowManager?.createGoogleAuthView();
});

ipcMain.on("openDocument", (_, documentLink) =>
  shell.openExternal(documentLink)
);

ipcMain.on("toggle-view", toggleWindowVisibility);

ipcMain.on("upload-local-app", () => {
  dialog
    .showOpenDialog({
      title: "Open Dialogue",
      message: "First Dialog",
      properties: ["openDirectory"]
    })
    .then(result => {
      // TODO
      console.log("result: ", result);
    });
});
ipcMain.handle("getUserFromStore", async () => {
  const result = store.get("userInfo");
  return result;
});

export const removeSetBrowserView = () => {
  windowManager?.removeSetBrowserView();
};
export const sendRouteToRedirect = (route: string) => {
  windowManager?.sendRouteToRedirect(route);
};
export const storeUserInfo = (userInfo: DisplayUserInfo) => {
  store.set("userInfo", userInfo);
};
