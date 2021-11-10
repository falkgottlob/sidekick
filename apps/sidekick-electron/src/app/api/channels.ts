import type { Stats } from "fs";

import {
  CreateBrowserViewOptions,
  EventMetadata,
  EventScreen,
  EventToApp,
  EventType,
  OpenChannelApps,
  OpenChannelCredentials,
  ReactStore,
  SidekickLocalApp,
  StoredDevelopers,
  UpdateOpenChannelUser
} from "@commure/sidekick-utils";
import { Rectangle } from "electron";

import {
  IpcMainInvocationChannel,
  IpcRendererListenerChannel
} from "../utils/crossProcess/ipc";

// IpcMainInvocationChannels
export const GetReactStoreValuesChannel = new IpcMainInvocationChannel<
  () => Promise<ReactStore>
>("getReactStoreValues");

export const UpdateReactStoreValueChannel = new IpcMainInvocationChannel<
  <Key extends keyof ReactStore>(
    key: Key,
    value: ReactStore[Key]
  ) => Promise<void>
>("updateReactStoreValue");

export const FolderSelectorChannel = new IpcMainInvocationChannel<
  () => Promise<string[] | undefined>
>("folderSelector");

export const ReadDirectoryContentsChannel = new IpcMainInvocationChannel<
  (path: string) => Promise<string[]>
>("readDirectoryContents");

export const ReadDirectoryStatChannel = new IpcMainInvocationChannel<
  (path: string) => Promise<Stats>
>("readDirectoryStat");

export const ReadFileChannel = new IpcMainInvocationChannel<
  (
    fileName: string,
    filePath?: string,
    options?: { encoding: BufferEncoding; flag?: string } | BufferEncoding
  ) => Promise<string>
>("readFile");

export const StartLocalServerChannel = new IpcMainInvocationChannel<
  (args?: string[], options?: Record<string, unknown>) => Promise<boolean>
>("startLocalServer");

export const KillDevServerChannel = new IpcMainInvocationChannel<
  () => Promise<boolean>
>("killDevServer");

export const GetOpenChannelCredsChannel = new IpcMainInvocationChannel<
  () => Promise<OpenChannelCredentials>
>("getOpenChannelCreds");

export const GetDeveloperInfoChannel = new IpcMainInvocationChannel<
  () => Promise<StoredDevelopers>
>("getDeveloperInfo");

export const DownloadAppZipChannel = new IpcMainInvocationChannel<
  (bundle: string, appId: string, version: number) => Promise<boolean>
>("downloadAppZip");

export const GetPlatformChannel = new IpcMainInvocationChannel<
  () => Promise<string>
>("getPlatform");

export const CloseBrowserViewChannel = new IpcMainInvocationChannel<
  () => Promise<void>
>("closeBrowserView");

export const ReloadBrowserViewChannel = new IpcMainInvocationChannel<
  () => Promise<void>
>("reloadBrowserView");

export const OpenDevToolsBrowserViewChannel = new IpcMainInvocationChannel<
  () => Promise<void>
>("openDevToolsBrowserView");

export const CloseDevToolsBrowserViewChannel = new IpcMainInvocationChannel<
  () => Promise<void>
>("closeDevToolsBrowserView");

export const SetVisibleBrowserViewChannel = new IpcMainInvocationChannel<
  (visible: boolean) => Promise<void>
>("setVisibleBrowserView");

export const SetBoundsBrowserViewChannel = new IpcMainInvocationChannel<
  (bounds: Rectangle) => Promise<void>
>("setBoundsBrowserView");

export const OpenBrowserViewChannel = new IpcMainInvocationChannel<
  (options: CreateBrowserViewOptions) => Promise<void>
>("openBrowserView");

export const OpenGoogleAuthViewChannel = new IpcMainInvocationChannel<
  () => Promise<void>
>("openGoogleAuthView");

export const OpenDocumentLinkChannel = new IpcMainInvocationChannel<
  (documentLink: string) => Promise<void>
>("openDocumentLink");

export const PingChannel = new IpcMainInvocationChannel<
  (appName: string, message: string) => Promise<void>
>("ping");

export const ShowNotificationChannel = new IpcMainInvocationChannel<
  (appName: string, message: string) => Promise<void>
>("showNotification");

export const SendEventToElectronChannel = new IpcMainInvocationChannel<
  (message: EventToApp) => Promise<void>
>("sendEventToElectron");

export const ToggleViewChannel = new IpcMainInvocationChannel<
  () => Promise<void>
>("toggleView");

export const TrackEventChannel = new IpcMainInvocationChannel<
  (
    eventName: EventType,
    screenName: EventScreen,
    metadata?: EventMetadata
  ) => Promise<void>
>("trackEvent");

export const SendLocalAppToStoreChannel = new IpcMainInvocationChannel<
  (localAppDetail: SidekickLocalApp[]) => Promise<void>
>("sendLocalAppToStore");

export const OpenAppStoreChannel = new IpcMainInvocationChannel<
  () => Promise<void>
>("openAppStore");

export const LogoutChannel = new IpcMainInvocationChannel<() => Promise<void>>(
  "logout"
);

export const QuitAppChannel = new IpcMainInvocationChannel<() => Promise<void>>(
  "quitApp"
);

export const UpdateOpenChannelUserDataChannel = new IpcMainInvocationChannel<
  (updateData: UpdateOpenChannelUser) => Promise<void>
>("updateOpenChannelUserData");

export const UninstallAppChannel = new IpcMainInvocationChannel<
  (appToUninstall: OpenChannelApps) => Promise<unknown>
>("uninstallApp");

export const GetHiddenChannel = new IpcMainInvocationChannel<
  () => Promise<boolean>
>("getHidden");

export const ReloadAppStoreChannel = new IpcMainInvocationChannel<
  () => Promise<void>
>("reloadAppStore");

export const CheckHashedValueChannel = new IpcMainInvocationChannel<
  (
    path: string,
    safeName: string,
    appVersion: string
  ) => Promise<{
    status: string;
    validHash: boolean;
  }>
>("checkHashedValue");

// IpcRendererListenerChannels
export const DevServerUpChannel = new IpcRendererListenerChannel<
  (log: string) => void
>("devServerUp");

export const DidFinishLoadChannel = new IpcRendererListenerChannel<() => void>(
  "did-finish-load"
);

export const DidFailLoadChannel = new IpcRendererListenerChannel<
  (error: unknown[]) => void
>("did-fail-load");

export const SetHiddenChannel = new IpcRendererListenerChannel<
  (hidden: boolean, instant: boolean) => void
>("setHidden");

export const UpdateStoreChannel = new IpcRendererListenerChannel<
  (newStoreValues: ReactStore | undefined) => void
>("updateStore");
