import { app, ipcMain, Notification } from "electron";
import { sumArray } from "bluejay";
import WindowManager from "./window-manager";
import { registerTray } from "./tray";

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

ipcMain.on("toggle-view", toggleWindowVisibility);

app.on("window-all-closed", (event: Event) => {
  event.preventDefault();
});

app.on("activate", toggleWindowVisibility);
