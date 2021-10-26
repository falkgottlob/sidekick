import {
  EventMetadata,
  EventToApp,
  EventType,
  OpenChannelCredentials,
  ReactStore,
  UpdateOpenChannelUser,
  StoredDevelopers,
  CreateBrowserViewOptions
} from "@commure/sidekick-utils";
import { contextBridge, ipcRenderer } from "electron";

const exposedMethods = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  electronToReact: (channel: string, func: (args: any[]) => void) => {
    ipcRenderer.on(channel, (_, ...args) => func(args));
  },

  fetchReactStore: () => {
    return ipcRenderer.invoke("getReactStoreValues") as Promise<ReactStore>;
  },

  updateReactStoreValue: <Key extends keyof ReactStore>(
    key: Key,
    value: ReactStore[Key]
  ) => {
    return ipcRenderer.invoke("updateReactStoreValue", key, value);
  },

  ipcRendererInvoke: (channel: string, ...args: unknown[]) =>
    ipcRenderer.invoke(channel, ...args),

  receiveMessage: (channel: string, func: (args: unknown[]) => void) => {
    ipcRenderer.on(channel, (_event, ...args) => func(args));
  },

  unsubscribeIpc: (channel: string) => {
    ipcRenderer.removeAllListeners(channel);
  },

  getOpenChannelCreds: () => {
    return ipcRenderer.invoke(
      "getOpenChannelCreds"
    ) as Promise<OpenChannelCredentials>;
  },

  getDeveloperInfo: () => {
    return ipcRenderer.invoke("getDeveloperInfo") as Promise<StoredDevelopers>;
  },

  downloadAppZip: (bundle: string, appId: string, version: number) => {
    return ipcRenderer.invoke("downloadAppZip", bundle, appId, version);
  },

  getPlatform: (): Promise<string> => {
    return ipcRenderer.invoke("getPlatform") as Promise<string>;
  },

  /*
   * Browser View Controls
   */

  closeBrowserView: () => ipcRenderer.send("closeBrowserView"),
  reloadBrowserView: () => ipcRenderer.send("reloadBrowserView"),
  openDevToolsBrowserView: () => ipcRenderer.send("openDevToolsBrowserView"),
  closeDevToolsBrowserView: () => ipcRenderer.send("closeDevToolsBrowserView"),
  setVisibleBrowserView: (visible: boolean) =>
    ipcRenderer.send("setVisibleBrowserView", visible),

  openBrowserView: (options: CreateBrowserViewOptions) =>
    ipcRenderer.send("openBrowserView", options),

  openGoogleAuthView: () => ipcRenderer.send("openGoogleAuthView"),

  openDocumentLink: (documentLink: string) => {
    ipcRenderer.send("openDocumentLink", documentLink);
  },

  ping: (appName: string, message: string) =>
    ipcRenderer.send("ping", appName, message),

  sendEventToElectron: (message: EventToApp) =>
    ipcRenderer.send("sendEventToElectron", message),

  toggleView: () => {
    ipcRenderer.send("toggleView");
  },

  trackEvent: (
    eventName: EventType,
    screenName: string,
    metadata?: EventMetadata
  ) => {
    ipcRenderer.send("trackEvent", eventName, screenName, metadata);
  },

  openAppStore: () => {
    ipcRenderer.send("openAppStore");
  },

  logout() {
    ipcRenderer.send("logout");
  },

  quitApp() {
    ipcRenderer.send("quitApp");
  },

  updateOpenChannelUserData(updateData: UpdateOpenChannelUser) {
    return ipcRenderer.invoke("updateOpenChannelUserData", updateData);
  }
};

export type SidecarWindowExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
