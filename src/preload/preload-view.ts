import { contextBridge, ipcRenderer } from "electron";

const exposedMethods = {
  ping: (appName: string, message: string) => {
    ipcRenderer.send("ping", appName, message);
  },
  recieveMessage: (channel: string, func: (args: any[]) => void) => {
    ipcRenderer.on(channel, (_event, ...args) => func(args));
  },
  showNotification: (appName: string, message: string) => {
    ipcRenderer.send("showNotification", appName, message);
  }
};

export type SidekickAppExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
