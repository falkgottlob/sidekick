import { contextBridge, ipcRenderer } from "electron";
function init(): void {
  contextBridge.exposeInMainWorld("electron", {
    electronToReact: (channel: string, func: (args: unknown[]) => void) => {
      ipcRenderer.on(channel, (_, ...args) => func(args));
    },
    getUserInfo: async () => {
      const result = await ipcRenderer.invoke("getUserFromStore");
      return result;
    },
    initiateGoogleAuth: () => ipcRenderer.send("openGoogleAuthWindow"),
    openDocumentLink: (documentLink: string) =>
      ipcRenderer.send("openDocument", documentLink),
    pingMain: (appName: string, message: string) =>
      ipcRenderer.send("ping", appName, message),
    sendEventToApps: (message: string) =>
      ipcRenderer.send("send-message", message),
    toggleAppView: () => ipcRenderer.send("open-app-view"),
    toggleView: () => ipcRenderer.send("toggle-view"),
    uploadLocalApp: () => ipcRenderer.send("upload-local-app")
  });
}

init();
