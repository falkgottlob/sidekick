import { app, BrowserWindow } from "electron";
import { sumArray } from "bluejay";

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
    win.loadFile("src/index.html");
  }
};

app.on("ready", createWindow);

app.on("window-all-closed", function () {
  if (process.platform != "darwin") {
    app.quit();
  }
});
