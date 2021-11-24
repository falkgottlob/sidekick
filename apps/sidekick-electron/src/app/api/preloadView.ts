import { StoreKey } from "@commure/sidekick-utils";
import { contextBridge, ipcRenderer } from "electron";

import { updateElectronStoreValue } from "./channels";

const exposedMethods = {
  ping: (appName: string, message: string) => {
    ipcRenderer.send("ping", appName, message);
  },
  // please do not remove and modify carefully, third party apps depend on this event.
  receiveMessage: (channel: string, func: (args: unknown[]) => void) => {
    ipcRenderer.on(channel, (_event, ...args) => func(args));
  },
  showNotification: (appName: string, message: string) => {
    ipcRenderer.send("showNotification", appName, message);
  },
  notifyOfflineStatus: () => {
    updateElectronStoreValue(StoreKey.EXEC_OFFLINE_ACTION, true);
  }
};

export type SidekickAppExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
