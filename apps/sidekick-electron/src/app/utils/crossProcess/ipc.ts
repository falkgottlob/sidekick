import { ipcMain, ipcRenderer } from "electron";

const existingInvocationChannelWrappedEventNames: Set<string> = new Set();

const existingListenerChannelWrappedEventNames: Set<string> = new Set();

/**
 * A Renderer-To-Main ipc channel
 *
 * @example
 * // In a shared file
 * export interface Example {
 *   a: number;
 *   b: string;
 * }
 *
 * export const getter = createIpcMainInvocationChannel<
 *   <K extends keyof Example>(key: K) => Promise<Example[K]>
 * >("getter");
 *
 * export const setter = createIpcMainInvocationChannel<
 *   <K extends keyof Example>(key: K, value: Example[K]) => Promise<void>
 * >("setter");
 *
 * // In a file running in a main process
 * import {Example, getter, setter} from './somewhere.ts'
 *
 * const example: Example = {
 *   a: 0,
 *   b: ''
 * }
 *
 * getter.setHandler(async key => example[key]);
 *
 * setter.setHandler(async (key, value) => {
 *   example[key] = value;
 * });
 *
 * // In a file running in the renderer process with access to the ipcRenderer
 * import {getter, setter} from './somewhere.ts'
 *
 * // res === 0
 * let res = await getter.invoke('a')
 *
 * await setter.invoke('a', 5)
 *
 * // res === 5
 * res = await getter.invoke('a')
 *
 */
export type IpcMainInvocationChannel<
  Handler extends (...args: never[]) => Promise<unknown>
> = Handler & {
  setHandler: (handler: Handler) => void;
};

export function createIpcMainInvocationChannel<
  Handler extends (...args: never[]) => Promise<unknown>
>(eventName: string): IpcMainInvocationChannel<Handler> {
  const wrappedEventName = `IpcMainInvocationChannel(${eventName})`;
  if (existingInvocationChannelWrappedEventNames.has(wrappedEventName)) {
    throw new Error(
      `Attempted to create a second IpcMainInvocationChannel with the event name "${eventName}".`
    );
  }
  existingInvocationChannelWrappedEventNames.add(wrappedEventName);
  return Object.assign(
    ((...args) => {
      if (ipcRenderer === undefined) {
        throw new Error("Attempted to invoke outside of a renderer process.");
      }
      return ipcRenderer.invoke(wrappedEventName, ...args);
    }) as Handler,
    {
      setHandler: (handler: Handler) => {
        if (ipcMain === undefined) {
          throw new Error(
            "Attempted to set an IpcMainInvocationChannel handler outside of the main process."
          );
        }
        ipcMain.removeHandler(wrappedEventName);
        ipcMain.handle(wrappedEventName, (_event, ...args) => {
          return handler(...(args as never[]));
        });
      }
    }
  );
}

/**
 * A Main-To-Renderer ipc channel
 *
 * @example
 * // In a shared file
 * export interface Example {
 *   a: number;
 *   b: string;
 * }
 *
 * export const channel = createIpcRendererListenerChannel<
 *   <K extends keyof Example>(key: K, value: Example[K]) => void
 * >("channel");
 *
 * // In a file running in a renderer process with access to the ipcRenderer
 * import {Example, channel} from './somewhere.ts'
 *
 * const example: Example = {
 *   a: 0,
 *   b: ''
 * }
 *
 * listenerChannel.setListener((key, value) => {
 *   example[key] = value;
 * });
 *
 * // In a file running in the main process with access to the BrowserWindow that has the listener
 * import {channel} from './somewhere.ts'
 * // ...
 * channel.createSender(someBrowserWindow.webContents)('a', 1)
 *
 */
export interface IpcRendererListenerChannel<
  Listener extends (...args: never[]) => void
> {
  setListener: (listener: Listener) => void;
  removeListener: () => void;
  createSender: (webContents: Electron.WebContents) => Listener;
}

export function createIpcRendererListenerChannel<
  Listener extends (...args: never[]) => void
>(eventName: string): IpcRendererListenerChannel<Listener> {
  const wrappedEventName = `IpcRendererListenerChannel(${eventName})`;
  if (existingListenerChannelWrappedEventNames.has(wrappedEventName)) {
    throw new Error(
      `Attempted to create a second IpcRendererListenerChannel with the event name "${eventName}".`
    );
  }
  existingListenerChannelWrappedEventNames.add(wrappedEventName);
  return {
    setListener: (listener: Listener) => {
      if (ipcRenderer === undefined) {
        throw new Error(
          "Attempted to set an IpcRendererListenerChannel listener outside of a renderer process."
        );
      }
      ipcRenderer.removeAllListeners(wrappedEventName);
      ipcRenderer.on(wrappedEventName, (_event, ...args) =>
        listener(...(args as never[]))
      );
    },

    removeListener: () => {
      if (ipcRenderer === undefined) {
        throw new Error(
          "Attempted to remove an IpcRendererListenerChannel listener outside of a renderer process."
        );
      }
      ipcRenderer.removeAllListeners(wrappedEventName);
    },

    createSender: (webContents: Electron.WebContents) => {
      return ((...args) =>
        webContents.send(wrappedEventName, ...args)) as Listener;
    }
  };
}
