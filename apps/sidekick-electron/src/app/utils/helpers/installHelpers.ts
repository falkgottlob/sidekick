import { join } from "path";
import { format } from "url";

import { StoreKey, OpenChannelApps } from "@commure/sidekick-utils";
import admZip from "adm-zip";
import { app } from "electron";
import fetch from "node-fetch";

import { StoreManager } from "../../managers/storeManager";

const saveInstallLocation = (url: string, appId: string) => {
  const installLocation =
    StoreManager.getReactStoreValue(StoreKey.INSTALL_LOCATIONS) || {};
  installLocation[appId] = url;
  StoreManager.setReactStoreValue(StoreKey.INSTALL_LOCATIONS, installLocation);
};

export const downloadZip = async (
  zipFile: string,
  appId: string
): Promise<string> => {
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
    saveInstallLocation(url, appId);
    return "installed";
  } catch (error) {
    console.error(error);
  }
};

export const verifyInstallOrDownload = (app: OpenChannelApps) => {
  const appInstallLocations =
    StoreManager.getReactStoreValue(StoreKey.INSTALL_LOCATIONS) || {};
  if (appInstallLocations[app.appId]) return;
  if (!app.customData?.bundle) {
    console.error(
      `${app.name} (id: ${app.appId}) is not installed and is missing a bundled file`
    );
    return;
  }
  downloadZip(app.customData.bundle, app.appId);
};
