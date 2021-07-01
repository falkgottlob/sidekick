const { contextBridge, ipcRenderer } = require('electron');
function init() {
  contextBridge.exposeInMainWorld(
    'electron',
    {
      pingMain: (appName, message) => ipcRenderer.send('ping', appName, message),
      toggleView: () => ipcRenderer.send('toggle-view'),
      sendEventToApps: (message) => ipcRenderer.send('send-message', message),
    },
  )
}

init();