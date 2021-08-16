import { contextBridge, ipcRenderer } from "electron";

type ElectronStore = {
  [key: string]: Record<string, unknown> | boolean | string;
};

const exposedMethods = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  electronToReact: (channel: string, func: (args: any[]) => void) => {
    ipcRenderer.on(channel, (_, ...args) => func(args));
  },

  fetchStore: async (): Promise<ElectronStore | unknown> => {
    // @ts-ignore: Unsafe return of an `any` typed value
    return await ipcRenderer.invoke("getStore");
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getPlatform: (): Promise<any> => {
    return ipcRenderer.invoke("getPlatform");
  },

  openGoogleAuthWindow: () => {
    ipcRenderer.send("openGoogleAuthWindow");
  },

  openDocumentLink: (documentLink: string) => {
    ipcRenderer.send("openDocumentLink", documentLink);
  },

  ping: (appName: string, message: string) =>
    ipcRenderer.send("ping", appName, message),

  sendEventToApps: (message: string) =>
    ipcRenderer.send("sendEventToApps", message),

  toggleAppView: () => {
    ipcRenderer.send("toggleAppView");
  },

  toggleView: () => {
    ipcRenderer.send("toggleView");
  },

  uploadLocalApp: () => {
    ipcRenderer.send("uploadLocalApp");
  },

  openAppStore: () => {
    ipcRenderer.send("openAppStore");
  }
};

export type SidecarWindowExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
