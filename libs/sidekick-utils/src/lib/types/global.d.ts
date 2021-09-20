import { SidecarWindowExposedMethods } from "../../../../../apps/sidekick-electron/src/app/api/preloadWindow";

declare global {
  interface Window {
    electron: SidecarWindowExposedMethods;
  }
}
