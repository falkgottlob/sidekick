const { contextBridge, ipcRenderer } = require('electron');
function initPreloadEmbedded() {
  contextBridge.exposeInMainWorld(
    'electron',
    {
      pingMain: (appName, message) => ipcRenderer.send('ping', appName, message),
      recieveMessage: (channel, func) => {
        ipcRenderer.on(channel, (event, ...args) => func(...args));
      }
    },
  )
}

initPreloadEmbedded();