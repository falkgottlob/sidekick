import { WindowManager } from "./window-manager";
import { AppStoreWindowManager } from "./app-store-window-manager";
import { GoogleClientManager } from "./googleClientManager";
import { EventManager } from "./event-manager";

export class ManagersContainer {
  private static windowManager: WindowManager;
  private static appStoreWindowManager: AppStoreWindowManager;
  private static googleClientManager: GoogleClientManager;
  private static eventManager: EventManager;

  // eslint-disable-next-line @typescript-eslint/no-empty-function,no-useless-constructor
  private constructor() {}

  public static getWindowManager(): WindowManager {
    if (!ManagersContainer.windowManager) {
      ManagersContainer.windowManager = new WindowManager();
    }
    return ManagersContainer.windowManager;
  }

  public static getAppStoreWindowManager(): AppStoreWindowManager {
    if (!ManagersContainer.appStoreWindowManager) {
      ManagersContainer.appStoreWindowManager = new AppStoreWindowManager();
    }
    return ManagersContainer.appStoreWindowManager;
  }

  public static getGoogleClientManager(): GoogleClientManager {
    if (!ManagersContainer.googleClientManager) {
      ManagersContainer.googleClientManager = new GoogleClientManager();
    }
    return ManagersContainer.googleClientManager;
  }

  public static getEventManager(): EventManager {
    if (!ManagersContainer.eventManager) {
      ManagersContainer.eventManager = new EventManager();
    }
    return ManagersContainer.eventManager;
  }
}
