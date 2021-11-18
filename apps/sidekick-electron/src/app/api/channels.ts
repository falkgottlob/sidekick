import type { Stats } from "fs";

import {
  CreateBrowserViewOptions,
  EventMetadata,
  EventScreen,
  EventToApp,
  EventType,
  OpenChannelApps,
  OpenChannelCredentials,
  ElectronStore,
  SidekickLocalApp,
  StoredDevelopers,
  UpdateOpenChannelUser
} from "@commure/sidekick-utils";
import { Rectangle } from "electron";
import { Response } from "node-fetch";

import {
  createIpcMainInvocationChannel,
  createIpcRendererListenerChannel
} from "../utils/crossProcess/ipc";

// IpcMainInvocationChannels
export const getElectronStoreValues = createIpcMainInvocationChannel<
  () => Promise<ElectronStore>
>("getElectronStoreValues");

export const updateElectronStoreValue = createIpcMainInvocationChannel<
  <Key extends keyof ElectronStore>(
    key: Key,
    value: ElectronStore[Key]
  ) => Promise<void>
>("updateElectronStoreValue");

export const folderSelector =
  createIpcMainInvocationChannel<() => Promise<string[] | undefined>>(
    "folderSelector"
  );

export const readDirectoryContents = createIpcMainInvocationChannel<
  (path: string) => Promise<string[]>
>("readDirectoryContents");

export const readDirectoryStat =
  createIpcMainInvocationChannel<(path: string) => Promise<Stats>>(
    "readDirectoryStat"
  );

export const readFile =
  createIpcMainInvocationChannel<
    (
      fileName: string,
      filePath?: string,
      options?: { encoding: BufferEncoding; flag?: string } | BufferEncoding
    ) => Promise<string>
  >("readFile");

export const startLocalServer =
  createIpcMainInvocationChannel<
    (args?: string[], options?: Record<string, unknown>) => Promise<boolean>
  >("startLocalServer");

export const killDevServer =
  createIpcMainInvocationChannel<() => Promise<boolean>>("killDevServer");

export const getOpenChannelCreds = createIpcMainInvocationChannel<
  () => Promise<OpenChannelCredentials | undefined>
>("getOpenChannelCreds");

export const getDeveloperInfo =
  createIpcMainInvocationChannel<() => Promise<StoredDevelopers | undefined>>(
    "getDeveloperInfo"
  );

export const downloadAppZip =
  createIpcMainInvocationChannel<
    (bundle: string, appId: string, version: number) => Promise<boolean>
  >("downloadAppZip");

export const getPlatform =
  createIpcMainInvocationChannel<() => Promise<string>>("getPlatform");

export const closeBrowserView =
  createIpcMainInvocationChannel<() => Promise<void>>("closeBrowserView");

export const reloadBrowserView =
  createIpcMainInvocationChannel<() => Promise<void>>("reloadBrowserView");

export const openDevToolsBrowserView = createIpcMainInvocationChannel<
  () => Promise<void>
>("openDevToolsBrowserView");

export const closeDevToolsBrowserView = createIpcMainInvocationChannel<
  () => Promise<void>
>("closeDevToolsBrowserView");

export const setVisibleBrowserView = createIpcMainInvocationChannel<
  (visible: boolean) => Promise<void>
>("setVisibleBrowserView");

export const setBoundsBrowserView = createIpcMainInvocationChannel<
  (bounds: Rectangle) => Promise<void>
>("setBoundsBrowserView");

export const openBrowserView =
  createIpcMainInvocationChannel<
    (options: CreateBrowserViewOptions) => Promise<void>
  >("openBrowserView");

export const openGoogleAuthView =
  createIpcMainInvocationChannel<() => Promise<void>>("openGoogleAuthView");

export const openDocumentLink =
  createIpcMainInvocationChannel<(documentLink: string) => Promise<void>>(
    "openDocumentLink"
  );

export const ping =
  createIpcMainInvocationChannel<
    (appName: string, message: string) => Promise<void>
  >("ping");

export const showNotification =
  createIpcMainInvocationChannel<
    (appName: string, message: string) => Promise<void>
  >("showNotification");

export const sendEventToElectron = createIpcMainInvocationChannel<
  (message: EventToApp) => Promise<void>
>("sendEventToElectron");

export const toggleView =
  createIpcMainInvocationChannel<() => Promise<void>>("toggleView");

export const trackEvent =
  createIpcMainInvocationChannel<
    (
      eventName: EventType,
      screenName: EventScreen,
      metadata?: EventMetadata
    ) => Promise<void>
  >("trackEvent");

export const sendLocalAppToStore = createIpcMainInvocationChannel<
  (localAppDetail: SidekickLocalApp[]) => Promise<void>
>("sendLocalAppToStore");

export const openAppStore =
  createIpcMainInvocationChannel<() => Promise<void>>("openAppStore");

export const logout =
  createIpcMainInvocationChannel<() => Promise<void>>("logout");

export const quitApp =
  createIpcMainInvocationChannel<() => Promise<void>>("quitApp");

export const updateOpenChannelUserData = createIpcMainInvocationChannel<
  (updateData: UpdateOpenChannelUser) => Promise<void>
>("updateOpenChannelUserData");

export const uninstallApp =
  createIpcMainInvocationChannel<
    (appToUninstall: OpenChannelApps) => Promise<Response>
  >("uninstallApp");

export const getHidden =
  createIpcMainInvocationChannel<() => Promise<boolean>>("getHidden");

export const reloadAppStore =
  createIpcMainInvocationChannel<() => Promise<void>>("reloadAppStore");

export const checkHashedValue = createIpcMainInvocationChannel<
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
export const DevServerUpChannel =
  createIpcRendererListenerChannel<(log: string) => void>("devServerUp");

export const DidFinishLoadChannel =
  createIpcRendererListenerChannel<() => void>("did-finish-load");

export const DidFailLoadChannel =
  createIpcRendererListenerChannel<(error: unknown[]) => void>("did-fail-load");

export const SetHiddenChannel =
  createIpcRendererListenerChannel<(hidden: boolean, instant: boolean) => void>(
    "setHidden"
  );

export const UpdateStoreChannel =
  createIpcRendererListenerChannel<
    (newStoreValues: ElectronStore | undefined) => void
  >("updateStore");
