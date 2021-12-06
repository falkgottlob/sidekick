import "source-map-support/register";

import { StoreKey } from "@commure/sidekick-utils";
import { app } from "electron";

import { ElectronEvents, SquirrelEvents } from "./app/events";
// App depends on ElectronEvents
// eslint-disable-next-line import/order
import { App } from "./app/app";
import { storeManager, windowManager } from "./app/managers";
import * as OfflineChecker from "./app/utils/helpers/offlineChecker";
// import { fibonacci } from "@commure/bluejay";

export class Main {
  static initialize() {
    if (SquirrelEvents.handleEvents()) {
      // squirrel event handled (except first run event) and app will exit in 1000ms, so don't do anything else
      app.quit();
    }
  }

  static bootstrapApp() {
    App.main();

    OfflineChecker.checkOfflineStatus();

    // Check offline status on an interval
    // If Sidekick is closed, skip all checks
    // If Sidekick is open, check every 60 seconds
    // If Sidekick is open, and we're currently offline, check every 10 seconds instead
    let offlineCheckCount = 0;
    setInterval(() => {
      offlineCheckCount++;
      if (offlineCheckCount > 6) offlineCheckCount = 0;

      if (windowManager.isWindowHidden) return;

      if (storeManager.get(StoreKey.IS_OFFLINE)) {
        OfflineChecker.checkOfflineStatus();
      } else if (offlineCheckCount === 6) {
        OfflineChecker.checkOfflineStatus();
      }
    }, 1000 * 10);
  }

  static bootstrapAppEvents() {
    ElectronEvents.bootstrapElectronEvents();

    // initialize auto updater service
    if (!App.isDevelopmentMode()) {
      // UpdateEvents.initAutoUpdateService();
    }
  }
}

// handle setup events as quickly as possible
Main.initialize();

// bootstrap app
Main.bootstrapApp();
Main.bootstrapAppEvents();

// Blue jay test
// console.log(`Native dependency demo fibonacci: ${fibonacci(3)}`);
