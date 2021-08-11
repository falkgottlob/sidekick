import { SidecarWindowExposedMethods } from "@/preload/preload-window";

declare global {
  interface Window {
    electron: SidecarWindowExposedMethods;
  }
}
