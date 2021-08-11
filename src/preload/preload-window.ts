import { contextBridge, ipcRenderer } from "electron";

const exposedMethods = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  electronToReact: (channel: string, func: (args: any[]) => void) => {
    ipcRenderer.on(channel, (_, ...args) => func(args));
  },

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  fetchStore: (): Promise<any> => {
    return ipcRenderer.invoke("getStore");
  },

  ipcRendererInvoke: (channel: string, ...args: any[]) =>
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
  },

  closeBrowserView: (browseViewId: string) => {
    ipcRenderer.send("close-browser-view", browseViewId);
  }
};

export type SidecarWindowExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
