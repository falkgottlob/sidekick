import { app, BrowserWindow } from "electron";
import { sumArray } from "bluejay";
import * as path from "path";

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

  if (process.env.NODE_ENV === "development") {
    win.loadURL("http://localhost:9000");
    win.webContents.openDevTools();
  } else {
    win.loadURL(`file://${path.join(__dirname, "../dist/index.html")}`);
  }
};

app.on("ready", createWindow);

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
