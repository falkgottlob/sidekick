import { MouseEvent, useEffect } from "react";

import { useStore } from "@app/StoreContext";
import { AppInfo, StoreKey } from "@commure/sidekick-utils";
import type { IpcRendererListenerChannel } from "apps/sidekick-electron/src/app/utils/crossProcess/ipc";
import { Rectangle } from "electron";

export const readSidekickInfo = async (path: string) => {
  const folderInfo = await window.electron.readDirectoryStat(path);
  const folderBirthtime = [new Date(folderInfo.birthtime)].map(date =>
    new Intl.DateTimeFormat("en-US").format(date)
  );

  const file = await window.electron.readFile("sidekick.json", path);
  return {
    ...JSON.parse(file),
    createdOn: folderBirthtime
  } as AppInfo;
};

export const createBrowserViewBoundaries = (
  baseBoundaries: Rectangle
): Rectangle => ({
  ...baseBoundaries,
  width: window.outerWidth - baseBoundaries.width,
  height: window.innerHeight - baseBoundaries.height
});

export const createAppViewBoundaries = (
  containerId: string
): Rectangle | undefined => {
  const elementBounds = document
    .getElementById(containerId)
    ?.getBoundingClientRect();
  if (elementBounds) {
    const { x, y, height, width } = elementBounds;
    // A Rectangle can only have integer components
    return {
      x: Math.round(x),
      y: Math.round(y),
      width: Math.round(width),
      height: Math.round(height - 10)
    };
  }
  return undefined;
};

export function useListener<Cb extends (...args: never[]) => void>(
  listener: IpcRendererListenerChannel<Cb>,
  cb: Cb
) {
  useEffect(() => {
    listener.setListener(cb);
    return () => listener.removeListener();
  }, [listener, cb]);
}

type OfflineActionProps = {
  onClick: (event: MouseEvent) => void;
};

export function useOfflineAction(
  onClick?: (event: MouseEvent) => void
): [OfflineActionProps, () => boolean] {
  const store = useStore();
  /**
   * Indicates if onClick callback can be called
   * by an event.
   * @returns {boolean} canTriggerClick
   */
  const canTriggerClick = () => {
    if (store?.isOffline) {
      window.electron.updateElectronStoreValue(
        StoreKey.EXEC_OFFLINE_ACTION,
        true
      );
      return false;
    }
    return true;
  };
  /**
   * @namespace props - Events listeners that must be added to React element.
   */
  const props = {
    /**
     * Standard click event listener.
     */
    onClick: (event: MouseEvent) => {
      if (canTriggerClick()) {
        onClick?.(event);
      }
    }
  };

  return [props, canTriggerClick];
}

export function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null;
}

export function hasErrors(
  val: unknown
): val is { errors: Array<Record<string, unknown>> } {
  return isRecord(val) && "errors" in val && Array.isArray(val.errors);
}
