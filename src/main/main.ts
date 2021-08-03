import { app, BrowserWindow, ipcMain, Notification, shell } from "electron";
import dotenv from "dotenv";
import { sumArray } from "bluejay";

import WindowManager from "./window-manager";
import { createGoogleAuthWindow } from "./googleAuth";
import { registerTray } from "./tray";

dotenv.config(); //Load environment variables at root

const windowManager = new WindowManager();

console.log(`Native dependency demo: ${sumArray([1, 2, 3])}`);

const createWindow = (): void => {
  windowManager.initializeWindow();
};

app.on("ready", () => {
  createWindow();
  registerTray();
});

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

ipcMain.on("openGoogleAuthWindow", () => {
  createGoogleAuthWindow();
});

ipcMain.on("openDocument", (_, documentLink) =>
  shell.openExternal(documentLink)
);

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

export const showMainWindow = () => {
  windowManager?.showMainWindow();
};
export const hideMainWindow = () => {
  windowManager?.hideMainWindow();
};
