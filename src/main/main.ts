import { app, BrowserWindow, BrowserView, ipcMain } from "electron";
import * as path from "path";

let win: Electron.BrowserWindow | null;
let view: Electron.BrowserView | null;
let isExtended = false;

const sidebarWidth = 300;
const sidebarHeight = 800;
const extendedWidth = 1200;
const defaultWebPreferences = {
  nodeIntegration: false,
  contextIsolation: true,
}

const createWindow = (): void => {
  win = new BrowserWindow({
    width: sidebarWidth,
    height: sidebarHeight,
    webPreferences: {
      ...defaultWebPreferences,
      preload: path.resolve(path.join(__dirname, "preload-window.js")),
      devTools: process.env.NODE_ENV !== "production"
    }
  });
  if (process.env.NODE_ENV === "development") {
    win.loadURL("http://localhost:9000");
    //win.webContents.openDevTools({mode: 'undocked'});
  } else {
    win.loadFile("src/index.html");
  }
};

const toggleView = (): void => {
  if (isExtended) {
    isExtended = false;
    win?.setBounds({ width: sidebarWidth });
    win?.setBrowserView(null);
  } else {
    isExtended = true;
    win?.setBounds({ width: extendedWidth });
    // Local dummy React app
    // openBrowserView('http://localhost:3000');
    openBrowserView('https://commure.com/');
  }
};

const openBrowserView = (url: string) => {
  if (!view) {
    view = new BrowserView({ 
      webPreferences: { 
        ...defaultWebPreferences, 
        preload: path.resolve(path.join(__dirname, "preload-view.js")), 
      } 
    });
    view.setAutoResize({ width: true, height: true });
    view.webContents.loadURL(url);
  }
  win?.setBrowserView(view);
  view.setBounds({ 
    x: sidebarWidth,
    y: 0,
    width: (win?.getBounds().width || extendedWidth) - sidebarWidth,
    height: win?.getBounds().height || sidebarHeight
  })
  view.webContents.openDevTools({mode: 'undocked'});
  win?.center();
}

app.on("ready", createWindow);

ipcMain.on("ping", (_, appName, message) => {
  console.log("From: ", appName, " - ", message);
});

ipcMain.on("send-message", (_, message) => {
  console.log("Sending sidecar message: ", message);
  view?.webContents.send('main-event', "First message!");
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
