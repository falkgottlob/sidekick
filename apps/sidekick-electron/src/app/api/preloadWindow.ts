import {
  EventMetadata,
  EventToApp,
  EventType,
  OpenChannelApps,
  OpenChannelCredentials,
  ReactStore,
  UpdateOpenChannelUser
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

  getOpenChannelCreds: () => {
    return ipcRenderer.invoke(
      "getOpenChannelCreds"
    ) as Promise<OpenChannelCredentials>;
  },

  downloadAppZip: (bundle: string, appId: string) => {
    return ipcRenderer.invoke("downloadAppZip", bundle, appId);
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

  sendEventToElectron: (message: EventToApp) =>
    ipcRenderer.send("sendEventToElectron", message),

  toggleView: () => {
    ipcRenderer.send("toggleView");
  },

  toggleSettingsInBrowserView: (view: string) => {
    ipcRenderer.send("toggleSettingsInBrowserView", view);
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

  closeBrowserView: (browseViewId: string) => {
    ipcRenderer.send("closeBrowserView", browseViewId);
  },

  logout() {
    ipcRenderer.send("logout");
  },

  quitApp() {
    ipcRenderer.send("quitApp");
  },

  updateOpenChannelUserData(updateData: UpdateOpenChannelUser) {
    return ipcRenderer.invoke("updateOpenChannelUserData", updateData);
  },

};

export type SidecarWindowExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
