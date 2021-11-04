import { join } from "path";
import { format } from "url";

import { StoreKey, OpenChannelApps } from "@commure/sidekick-utils";
import admZip from "adm-zip";
import { app } from "electron";
import fetch from "node-fetch";

import { StoreManager } from "../../managers/storeManager";

const saveInstallLocation = (url: string, appId: string, version: number) => {
  const installLocation =
    StoreManager.getReactStoreValue(StoreKey.INSTALL_LOCATIONS) || {};
  installLocation[appId] = {
    location: url,
    version
  };
  StoreManager.setReactStoreValue(StoreKey.INSTALL_LOCATIONS, installLocation);
};

export const downloadZip = async (
  zipFile: string,
  appId: string,
  version: number
): Promise<boolean> => {
  const pathToUserData = app.getPath("userData");
  try {
    const response = await fetch(`https:${zipFile}`, {
      method: "GET"
    });
    const blobFile = await response.buffer();
    const zip = new admZip(blobFile);
    zip.extractAllTo(`${pathToUserData}/${appId}`, true);
    const url = format({
      pathname: join(pathToUserData, `${appId}/dist`),
      protocol: "file:",
      slashes: true
    });
    saveInstallLocation(url, appId, version);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
};

export const verifyInstallOrDownload = (app: OpenChannelApps) => {
  const appInstallLocations =
    StoreManager.getReactStoreValue(StoreKey.INSTALL_LOCATIONS) || {};
  const installedApp = appInstallLocations[app.appId];
  if (installedApp && installedApp.version === app.version) return;
  if (!app.customData?.bundle) {
    console.error(
      `${app.name} (id: ${app.appId}) is not installed and is missing a bundled file`
    );
    return;
  }
  downloadZip(app.customData.bundle, app.appId, app.version);
};
