import { app, BrowserWindow } from "electron";
let win: Electron.BrowserWindow | null;

const createWindow = (): void => {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      devTools: process.env.NODE_ENV !== "production"
    }
  });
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
