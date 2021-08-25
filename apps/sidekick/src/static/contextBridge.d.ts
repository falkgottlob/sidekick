import { SidecarWindowExposedMethods } from "../../../sidekick-electron/src/app/api/preload-window";

declare global {
  interface Window {
    electron: SidecarWindowExposedMethods;
  }
}
