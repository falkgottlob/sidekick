import { contextBridge } from "electron";

import * as channels from "./channels";

const exposedMethods = {
  fetchReactStore: channels.GetReactStoreValuesChannel.invoke,

  updateReactStoreValue: channels.UpdateReactStoreValueChannel.invoke,

  getOpenChannelCreds: channels.GetOpenChannelCredsChannel.invoke,

  getDeveloperInfo: channels.GetDeveloperInfoChannel.invoke,

  downloadAppZip: channels.DownloadAppZipChannel.invoke,

  getPlatform: channels.GetPlatformChannel.invoke,

  /*
   * Browser View Controls
   */

  closeBrowserView: channels.CloseBrowserViewChannel.invoke,
  reloadBrowserView: channels.ReloadBrowserViewChannel.invoke,
  openDevToolsBrowserView: channels.OpenDevToolsBrowserViewChannel.invoke,
  closeDevToolsBrowserView: channels.CloseDevToolsBrowserViewChannel.invoke,
  setVisibleBrowserView: channels.SetVisibleBrowserViewChannel.invoke,
  setBoundsBrowserView: channels.SetBoundsBrowserViewChannel.invoke,

  openBrowserView: channels.OpenBrowserViewChannel.invoke,

  openGoogleAuthView: channels.OpenGoogleAuthViewChannel.invoke,

  openDocumentLink: channels.OpenDocumentLinkChannel.invoke,

  ping: channels.PingChannel.invoke,

  sendEventToElectron: channels.SendEventToElectronChannel.invoke,

  toggleView: channels.ToggleViewChannel.invoke,

  trackEvent: channels.TrackEventChannel.invoke,

  openAppStore: channels.OpenAppStoreChannel.invoke,

  logout: channels.LogoutChannel.invoke,

  quitApp: channels.QuitAppChannel.invoke,

  updateOpenChannelUserData: channels.UpdateOpenChannelUserDataChannel.invoke,

  setListenerForDevServerUp: channels.DevServerUpChannel.setListener,
  removeListenerForDevServerUp: channels.DevServerUpChannel.removeListener,

  setListenerForDidFinishLoad: channels.DidFinishLoadChannel.setListener,
  removeListenerForDidFinishLoad: channels.DidFinishLoadChannel.removeListener,

  setListenerForDidFailLoad: channels.DidFailLoadChannel.setListener,
  removeListenerForDidFailLoad: channels.DidFailLoadChannel.removeListener,

  setListenerForSetHidden: channels.SetHiddenChannel.setListener,
  removeListenerForSetHidden: channels.SetHiddenChannel.removeListener,

  setListenerForUpdateStore: channels.UpdateStoreChannel.setListener,
  removeListenerForUpdateStore: channels.UpdateStoreChannel.removeListener,

  uninstallApp: channels.UninstallAppChannel.invoke,
  getHidden: channels.GetHiddenChannel.invoke,
  sendLocalAppToStore: channels.SendLocalAppToStoreChannel.invoke,
  folderSelector: channels.FolderSelectorChannel.invoke,
  reloadAppStore: channels.ReloadAppStoreChannel.invoke,
  readDirectoryStat: channels.ReadDirectoryStatChannel.invoke,
  readFile: channels.ReadFileChannel.invoke,
  readDirectoryContents: channels.ReadDirectoryContentsChannel.invoke,
  killDevServer: channels.KillDevServerChannel.invoke,
  startLocalServer: channels.StartLocalServerChannel.invoke,
  checkHashedValue: channels.CheckHashedValueChannel.invoke
};

export type SidecarWindowExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
