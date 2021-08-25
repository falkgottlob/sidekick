import { AppInfo } from "@sidekick/sidekick-utils";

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
