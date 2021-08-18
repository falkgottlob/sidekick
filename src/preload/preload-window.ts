import { contextBridge, ipcRenderer } from "electron";
import { EventToApp } from "@/renderer/types";

const exposedMethods = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  electronToReact: (channel: string, func: (args: any[]) => void) => {
    ipcRenderer.on(channel, (_, ...args) => func(args));
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fetchStore: (): Promise<any> => {
    return ipcRenderer.invoke("getStore");
  },

  clearStore: () => {
    return ipcRenderer.invoke("clearStore");
  },

  ipcRendererInvoke: (channel: string, ...args: unknown[]) =>
    ipcRenderer.invoke(channel, ...args),

  receiveMessage: (channel: string, func: (args: unknown[]) => void) => {
    ipcRenderer.on(channel, (event, ...args) => func(args));
  },

  getPlatform: (): Promise<string> => {
    return ipcRenderer.invoke("getPlatform") as Promise<string>;
  },

  openGoogleAuthWindow: () => {
    ipcRenderer.send("openGoogleAuthWindow");
  },

  openDocumentLink: (documentLink: string) => {
    ipcRenderer.send("openDocumentLink", documentLink);
  },

  ping: (appName: string, message: string) =>
    ipcRenderer.send("ping", appName, message),

  sendEventToApps: (message: EventToApp) =>
    ipcRenderer.send("sendEventToApps", message),

  toggleView: () => {
    ipcRenderer.send("toggleView");
  },

  openAppStore: () => {
    ipcRenderer.send("openAppStore");
  },

  closeBrowserView: (browseViewId: string) => {
    ipcRenderer.send("closeBrowserView", browseViewId);
  },

  sendLocalAppToStore: (localAppDetail: {
    id: string;
    name: string;
    description: string;
    path: string[];
  }) => {
    ipcRenderer.send("sendLocalAppToStore", localAppDetail);
  }
};

export type SidecarWindowExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
