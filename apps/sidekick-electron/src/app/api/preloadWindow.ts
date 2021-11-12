import { contextBridge } from "electron";

import { IpcMainInvocationChannel } from "../utils/crossProcess/ipc";
import * as channels from "./channels";

type Serializable<T> = {
  [P in keyof T]: T[P] extends IpcMainInvocationChannel<infer H> ? H : T[P];
};

// Strips out the setHandler methods since properties on functions aren't supported by `exposeInMainWorld`
const exposedMethods = {
  ...(channels as Serializable<typeof channels>)
};

export type SidecarWindowExposedMethods = typeof exposedMethods;

contextBridge.exposeInMainWorld("electron", exposedMethods);
