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

export const downloadZip = (zip: string, appId: string): Promise<string> => {
  const pathToUserData = app.getPath("userData");
  return new Promise((resolve, reject) => {
    fetch(`https:${zip}`, {
      method: "GET"
    })
      .then(res => {
        res
          .buffer()
          .then(blobFile => {
            const zip = new admZip(blobFile);
            zip.extractAllTo(`${pathToUserData}/${appId}`, true);
            const url = format({
              pathname: join(pathToUserData, `${appId}/dist/index.html`), // need to find out how this dist is generated, how will we tell between different apps
              protocol: "file:",
              slashes: true
            });
            saveInstallLocation(url, appId);
            resolve("installed");
          })
          .catch(reject);
      })
      .catch(reject);
  });
};

export const checkInstallLoaction = (app: OpenChannelApps) => {
  const installedApps =
    StoreManager.getReactStoreValue(StoreKey.INSTALL_LOCATIONS) || {};
  if (installedApps[app.appId]) return;
  if (!app.customData?.bundle) {
    throw new Error(
      `${app.name} (id: ${app.appId}) is not installed and is missing a bundled file`
    );
  }
  downloadZip(app.customData.bundle, app.appId);
};
