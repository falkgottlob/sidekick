import log from "electron-log";
import { autoUpdater } from "electron-updater";

import { environment } from "../../environments/environment";

log.transports.file.level = "debug";
autoUpdater.logger = log;

class UpdatesManager {
  constructor() {
    const token = environment.cloudsmithEntitlementToken;
    autoUpdater.setFeedURL(
      `https://dl.cloudsmith.io/${token}/commure/sidekick-testbed-internal/raw/versions/latest`
    );
  }

  checkForUpdates() {
    // This function looks for version updates only if the app is packaged.
    autoUpdater.checkForUpdatesAndNotify();
  }
}

export const updatesManager = new UpdatesManager();
