import { app, ipcMain, Notification, shell } from "electron";
import dotenv from "dotenv";
import { sumArray } from "bluejay";

import WindowManager from "./window-manager";
import { registerTray } from "./tray";
import { DisplayUserInfo } from "@/renderer/types";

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
  registerTray();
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

export const removeSetBrowserView = () => {
  windowManager?.removeSetBrowserView();
};
export const sendRouteToRedirect = (route: string) => {
  windowManager?.sendRouteToRedirect(route);
};
export const sendUserInfo = (userInfo: DisplayUserInfo) => {
  windowManager?.sendUserInfo(userInfo);
};
