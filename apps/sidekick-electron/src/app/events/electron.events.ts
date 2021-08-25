/**
 * This module is responsible on handling all the inter process communications
 * between the frontend to the electron backend.
 */

import { app, dialog, ipcMain, Notification, shell } from 'electron';
import { environment } from '../../environments/environment';
import fs from 'fs';
import path from 'path';
import ManagersContainer from '../managers/managersContainer';
import { ElectronStoreValue } from '@sidekick/sidekick-utils';

const windowManager = ManagersContainer.getWindowManager();
const appStoreWindowManager = ManagersContainer.getAppStoreWindowManager();

export default class ElectronEvents {
  static toggleWindowVisibility = () => {
    windowManager.toggleWindowVisibility();
  };

  static folderSelector = () => {
    return dialog.showOpenDialog({
      title: "Select the project's folder",
      buttonLabel: 'select folder',
      properties: ['openDirectory'],
    });
  };

  static removeSetBrowserView = () => {
    windowManager?.removeSetBrowserView();
  };
  static clearAuthWindow = () => {
    windowManager?.clearGoogleAuthWindow();
  };
  static updateElectronStore = (key: string, value: ElectronStoreValue) => {
    windowManager?.sendUpdatedStore(key, value);
  };

  static handleWindowRestore = () => appStoreWindowManager.focusWindow();

  static createWindow = (): void => {
    windowManager.initMainWindow();
    windowManager.loadMainWindow();
    windowManager.setOnWindowRestore(ElectronEvents.handleWindowRestore);
    windowManager.setOnWindowShow(ElectronEvents.handleWindowRestore);
  };

  static bootstrapElectronEvents(): Electron.IpcMain {
    return ipcMain;
  }
}

// Retrieve app version
ipcMain.handle('get-app-version', (event) => {
  console.log(`Fetching application version... [v${environment.version}]`);

  return environment.version;
});

// Handle App termination
ipcMain.on('quit', (event, code) => {
  windowManager?.clearStore();
  app.exit(code);
});

ipcMain.handle('getPlatform', () => Promise.resolve(process.platform));

ipcMain.handle('getStore', () => {
  return windowManager?.getEntireStore();
});

ipcMain.on('ping', (_, appName, message) =>
  console.log('Ping From: ', appName, ' - ', message)
);

ipcMain.on('showNotification', (_, appName: string, message) => {
  const notification = {
    title: `${appName} Notification`,
    body: message,
  };
  new Notification(notification).show();
});

ipcMain.on('sendEventToApps', (_, message) =>
  windowManager.sendMessageToApp(message)
);

ipcMain.on('openGoogleAuthWindow', () => {
  windowManager?.createGoogleAuthView();
});

ipcMain.on('openDocumentLink', (_, documentLink) =>
  shell.openExternal(documentLink)
);

ipcMain.on('toggleView', ElectronEvents.toggleWindowVisibility);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
ipcMain.on('closeBrowserView', (_, _browserViewId: string) => {
  // use the _browserViewId once we support more views
  windowManager.closeBrowserView();
});

// sends app detail to the store
ipcMain.handle('sendLocalAppToStore', (_, localAppDetail) => {
  windowManager?.sendUpdatedStore('localApps', localAppDetail);
});

ipcMain.handle('folderSelector', () =>
  ElectronEvents.folderSelector().then((paths) => paths.filePaths)
);

ipcMain.handle('readDirectoryContents', (event, path: string) =>
  fs.readdirSync(path)
);

ipcMain.handle('readDirectoryStat', (event, path: string) => fs.statSync(path));

ipcMain.handle(
  'readFile',
  (
    event,
    fileName: string,
    filePath = __dirname,
    options = { encoding: 'utf-8' }
  ) => fs.readFileSync(path.resolve(filePath, fileName), options)
);

ipcMain.handle(
  'startLocalServer',
  (
    event,
    command: string,
    args?: string[],
    options?: Record<string, unknown>
  ) => windowManager.startLocalServer(command, args, options)
);

ipcMain.handle('openBrowserView', (event, url, options) =>
  windowManager.openBrowserView(url, options)
);

ipcMain.handle('openDevToolsDevApp', () => windowManager.openDevToolsAppView());

ipcMain.handle('closeDevToolsDevApp', () =>
  windowManager.closeDevToolsAppView()
);

ipcMain.handle('killDevServer', () => windowManager.killLocalServer());

ipcMain.on('openAppStore', () => {
  appStoreWindowManager.openWindow();
});
