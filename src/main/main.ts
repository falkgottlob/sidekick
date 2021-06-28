import {app, BrowserWindow} from 'electron';
import * as path from "path";
import * as url from "url";

let win;

const createWindow = (): void => {
    win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            nodeIntegration: true
        }
    });
    win.loadFile("src/renderer/index.html");

    win.webContents.openDevTools();

}

app.on('ready', createWindow);

app.on('window-all-closed', function() {
    if (process.platform != 'darwin') {
      app.quit();
    }
  });