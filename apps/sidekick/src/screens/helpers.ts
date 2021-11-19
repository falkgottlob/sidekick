import { useEffect } from "react";

import { AppInfo } from "@commure/sidekick-utils";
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

export const createAppViewBoundaries = (containerId: string) => {
  const elementBounds = document
    .getElementById(containerId)
    ?.getBoundingClientRect();
  if (elementBounds) {
    const { x, y, height, width } = elementBounds;
    return { x, y, width, height: height - 10 };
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
