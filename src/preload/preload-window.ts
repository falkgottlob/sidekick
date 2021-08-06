import { contextBridge, ipcRenderer } from "electron";
function init(): void {
  contextBridge.exposeInMainWorld("electron", {
    initiateGoogleAuth: () => ipcRenderer.send("openGoogleAuthWindow"),
    openDocumentLink: (documentLink: string) =>
      ipcRenderer.send("openDocument", documentLink),
    pingMain: (appName: string, message: string) =>
      ipcRenderer.send("ping", appName, message),
    recieveRoute: (channel: string, func: (args: unknown[]) => void) => {
      ipcRenderer.on(channel, (event, ...args) => func(args));
    },
    sendEventToApps: (message: string) =>
      ipcRenderer.send("send-message", message),
    toggleAppView: () => ipcRenderer.send("open-app-view"),
    toggleView: () => ipcRenderer.send("toggle-view")
  });
}

init();
