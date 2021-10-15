import { AppInfo } from "@commure/sidekick-utils";
import { Rectangle } from "electron";

export const readSidekickInfo = async (path: string) => {
  const folderInfo = await window.electron.ipcRendererInvoke(
    "readDirectoryStat",
    path
  );
  const folderBirthtime = [new Date(folderInfo.birthtime)].map(date =>
    new Intl.DateTimeFormat("en-US").format(date)
  );

  const file = await window.electron.ipcRendererInvoke(
    "readFile",
    "sidekick.json",
    path
  );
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
