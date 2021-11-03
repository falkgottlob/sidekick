import { ipcMain, ipcRenderer } from "electron";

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
 * export const getter = new IpcMainInvocationChannel<
 *   <K extends keyof Example>(key: K) => Promise<Example[K]>
 * >("getter");
 *
 * export const setter = new IpcMainInvocationChannel<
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
export class IpcMainInvocationChannel<
  Handler extends (...args: never[]) => Promise<unknown>
> {
  private static readonly existingChannelWrappedEventNames: Set<string> =
    new Set();

  private readonly wrappedEventName: string;
  constructor(eventName: string) {
    const wrappedEventName = `IpcMainInvocationChannel(${eventName})`;
    if (
      IpcMainInvocationChannel.existingChannelWrappedEventNames.has(
        wrappedEventName
      )
    ) {
      throw new Error(
        `Attempted to create a second IpcMainInvocationChannel with the event name "${eventName}".`
      );
    }
    IpcMainInvocationChannel.existingChannelWrappedEventNames.add(
      wrappedEventName
    );
    this.wrappedEventName = wrappedEventName;
  }

  setHandler = (handler: Handler) => {
    if (ipcMain === undefined) {
      throw new Error(
        "Attempted to set an IpcMainInvocationChannel handler outside of the main process."
      );
    }
    ipcMain.removeHandler(this.wrappedEventName);
    ipcMain.handle(this.wrappedEventName, (_event, ...args) => {
      return handler(...(args as never[]));
    });
  };

  readonly invoke = ((...args) => {
    if (ipcRenderer === undefined) {
      throw new Error("Attempted to invoke outside of a renderer process.");
    }
    return ipcRenderer.invoke(this.wrappedEventName, ...args);
  }) as Handler;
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
 * export const channel = new IpcRendererListenerChannel<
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
export class IpcRendererListenerChannel<
  Listener extends (...args: never[]) => void
> {
  private static readonly existingChannelWrappedEventNames: Set<string> =
    new Set();

  private readonly wrappedEventName: string;
  constructor(eventName: string) {
    const wrappedEventName = `IpcRendererListenerChannel(${eventName})`;
    if (
      IpcRendererListenerChannel.existingChannelWrappedEventNames.has(
        wrappedEventName
      )
    ) {
      throw new Error(
        `Attempted to create a second IpcRendererListenerChannel with the event name "${eventName}".`
      );
    }
    IpcRendererListenerChannel.existingChannelWrappedEventNames.add(
      wrappedEventName
    );
    this.wrappedEventName = wrappedEventName;
  }

  setListener = (listener: Listener) => {
    if (ipcRenderer === undefined) {
      throw new Error(
        "Attempted to set an IpcRendererListenerChannel listener outside of a renderer process."
      );
    }
    ipcRenderer.removeAllListeners(this.wrappedEventName);
    ipcRenderer.on(this.wrappedEventName, (_event, ...args) =>
      listener(...(args as never[]))
    );
  };

  removeListener = () => {
    if (ipcRenderer === undefined) {
      throw new Error(
        "Attempted to remove an IpcRendererListenerChannel listener outside of a renderer process."
      );
    }
    ipcRenderer.removeAllListeners(this.wrappedEventName);
  };

  createSender = (webContents: Electron.WebContents) => {
    return ((...args) =>
      webContents.send(this.wrappedEventName, ...args)) as Listener;
  };
}
