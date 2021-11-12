import { join, resolve } from "path";
import { format } from "url";

import {
  StoreKey,
  EventToApp,
  Actions,
  EventType,
  EventScreen,
  EventMetadata,
  ReactStore
} from "@commure/sidekick-utils";
import { BrowserView, BrowserWindow, screen, app, Rectangle } from "electron";

import {
  DevServerUpChannel,
  SetHiddenChannel,
  UpdateStoreChannel
} from "../api/channels";
import { App } from "../app";
import {
  DEFAULT_WEB_PREFERENCES,
  RENDERER_APP_NAME,
  SIDECAR_LOCAL_URL,
  getSidecarBounds,
  shouldForceLogout,
  shouldRefreshTokens,
  anAuthenticatedDeveloper,
  getTray
} from "../utils";
import * as OfflineChecker from "../utils/helpers/offlineChecker";
import { browserViewManager } from "./browserViewManager";
import { EventManager } from "./eventManager";
import { googleClientManager } from "./googleClientManager";
import { openChannelManager } from "./openChannelManager";
import { StoreManager } from "./storeManager";

class WindowManager {
  private window?: BrowserWindow;

  private isCurrentWindowHidden = true;
  private transitionInProgress = false;

  private currentBrowserView: {
    browserView: BrowserView;
    boundsCalculator: (workArea: Rectangle) => Rectangle;
  } | null = null;

  private isWindowsFocused = false;
  private windowWorkArea?: Rectangle;

  get isWindowHidden() {
    return this.isCurrentWindowHidden;
  }

  private set isWindowHidden(newVal) {
    this.isCurrentWindowHidden = newVal;
  }

  get isFocused() {
    return this.isWindowsFocused;
  }

  private set isFocused(newVal) {
    this.isWindowsFocused = newVal;
  }

  private get workArea(): Rectangle {
    this.windowWorkArea ??= screen.getPrimaryDisplay().workArea;
    return this.windowWorkArea;
  }

  onReady() {
    screen.on("display-metrics-changed", this.refreshPosition);
    // default to login screen if not an authenticated developer
    if (!anAuthenticatedDeveloper()) {
      StoreManager.setReactStoreValue(
        StoreKey.AUTHENTICATED_WITH_GOOGLE,
        false
      );
      StoreManager.deleteFromReactStore(
        StoreKey.AUTHENTICATED_WITH_OPEN_CHANNEL
      );
    }
  }

  refreshPosition = () => {
    // clear work area cache
    this.windowWorkArea = undefined;

    if (!this.window) {
      this.initMainWindow();
    } else {
      this.window?.setBounds(getSidecarBounds(this.workArea), false);
      this.currentBrowserView?.browserView.setBounds(
        this.currentBrowserView.boundsCalculator(this.workArea)
      );
    }
  };

  initMainWindow() {
    if (this.window && !this.window.isVisible) {
      this.window.close();
      this.window = undefined;
    }
    if (!this.window) {
      const initialBounds = getSidecarBounds(this.workArea);

      this.window = new BrowserWindow({
        ...initialBounds,
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: resolve(join(__dirname, "preloadWindow.js")),
          devTools: App.isDevelopmentMode(),
          // We need to do this so we can open and close sidecar offscreen for the
          // taskbar thumbnail
          backgroundThrottling: !App.isWindowsPlatform()
        },
        resizable: false,
        frame: false,
        roundedCorners: false,
        transparent: true,
        closable: false,
        movable: false,
        minimizable: false,
        acceptFirstMouse: true
      });
      this.window.once("ready-to-show", () => {
        const notifyReact = (newValue?: ReactStore) => {
          if (this.window) {
            UpdateStoreChannel.createSender(this.window.webContents)(newValue);
          }
        };
        StoreManager.getStoreObject().onDidChange(
          StoreKey.REACT_STORE,
          newValue => notifyReact(newValue)
        );
      });
      this.isFocused = this.window.isFocused();

      if (App.isMacPlatform()) {
        this.window.webContents.on("before-input-event", (_event, input) => {
          if (input.meta && input.key.toLowerCase() === "h") {
            app.hide();
          }
        });
      }

      this.window.on("focus", () => {
        if (this.isWindowHidden) this.toggleWindowVisibility();
        this.isFocused = true;
        const inactiveTime = StoreManager.getElectronStoreValue(
          StoreKey.INACTIVE_TIME
        );
        const tokenExpiry = StoreManager.getElectronStoreValue(
          StoreKey.TOKEN_EXPIRY
        );
        if (shouldForceLogout(inactiveTime)) {
          browserViewManager.close();
          this.logout().catch(e => console.error(e));
        }
        if (
          StoreManager.getReactStoreValue(StoreKey.AUTHENTICATED_WITH_GOOGLE) &&
          shouldRefreshTokens(tokenExpiry)
        ) {
          googleClientManager.refreshTokens();
        }
      });

      this.window.on("blur", () => {
        // The blur event is triggered before the tray callback is fired
        // So, we need to detect if the tray icon was clicked.
        // If the tray icon is clicked, our other handler will focus the window
        const trayBounds = getTray()?.getBounds();
        const cursorPos = screen.getCursorScreenPoint();
        if (
          trayBounds &&
          cursorPos.x >= trayBounds.x &&
          cursorPos.x < trayBounds.x + trayBounds.width &&
          cursorPos.y >= trayBounds.y &&
          cursorPos.y < trayBounds.y + trayBounds.height
        )
          return;

        this.isFocused = false;
        StoreManager.setElectronStoreValue(
          StoreKey.INACTIVE_TIME,
          new Date().toUTCString()
        );
      });

      this.window.on("closed", () => app.quit());

      if (process.platform === "win32") {
        // For when the display metrics changed while the window was hidden.
        // We wait 50 ms because when it is minimized it is moved offscreen and expanded
        // so we need to give it some time to shrink offscreen before we move it back
        this.window.on("restore", () => {
          setTimeout(this.refreshPosition, 50);
        });
      }
    }

    // Smoothly animate Sidekick out when launched
    this.toggleWindowVisibility();
  }

  loadMainWindow() {
    if (!this.window) return;
    if (App.isDevelopmentMode()) {
      this.window.loadURL(SIDECAR_LOCAL_URL).catch(e => console.error(e));
      // Show devtools for main window
      this.window.webContents.openDevTools({ mode: "undocked" });
    } else {
      this.window
        .loadURL(
          format({
            pathname: join(__dirname, "..", RENDERER_APP_NAME, "index.html"),
            protocol: "file:",
            slashes: true
          })
        )
        .catch(e => console.error(e));
    }
  }

  async logout() {
    await googleClientManager.clearAuthCredentials();
  }

  focusWindow = () => {
    if (this.window?.isMinimized()) {
      this.window?.restore();
    }
    this.window?.focus();
  };

  setOnWindowRestore = (onWindowRestore: () => void) => {
    this.window?.on("restore", onWindowRestore);
  };

  setOnWindowShow = (onWindowShow: () => void) => {
    this.window?.on("show", onWindowShow);
  };

  toggleWindowVisibility() {
    if (this.transitionInProgress) return;
    this.transitionInProgress = true;

    this.isWindowHidden = !this.isWindowHidden;
    if (!this.isWindowHidden) {
      // On macOS, minimizing the window shows a 2nd icon in the dock for the
      // minimized window, so we hide it instead, which simply makes the window
      // disappear without any other side effects.
      // On Windows, hiding the window removes the Sidekick icon from the task
      // bar completely. It also has an animation when un-hiding the window. So,
      // we minimize the window, which has none of those side effects.
      if (App.isMacPlatform()) {
        this.window?.show();
      } else {
        this.window?.restore();
      }

      // When the Sidecar is opened, check if we're offline
      OfflineChecker.checkOfflineStatus();
    } else {
      this.window?.setBrowserView(null);
    }
    // Shrink or expand with smooth transition.
    if (this.window) {
      SetHiddenChannel.createSender(this.window.webContents)(
        this.isWindowHidden,
        false
      );
    }

    setTimeout(() => this.onWindowTransitionFinished(), 500);
  }

  onWindowTransitionFinished() {
    this.transitionInProgress = false;
    if (this.isWindowHidden) {
      if (App.isMacPlatform()) {
        this.window?.hide();
      } else {
        /*
          We do this hacky business because Windows does this thing where if you hover
          over the app icon in the taskbar, it will show you a little screenshot of the app windows,
          even those that are minimized.

          Cool feature, for sure.

          Problem is this screenshot is taken when the window is minimized. For pretty much any
          other app this would be fine, but we actually do this smooth transition and
          shrink the window to a little sliver before we actually tell Windows to minimize it,
          so the screenshot of the window that Windows takes is that little sliver and that's
          what shows up when you hover over the sidekick icon when sidecar is minimized.

          The solution is thus:
            * To hide sidecar
              1. Do a smooth shrink of the sidecar window, but don’t actually minimize it.
              2. Move the window *WAY* offscreen, to coordinates {x: 99999, y: 99999}.
              3. Expand sidecar, and tell it to skip the smooth transition, just do it instantly.
              4. Wait 50 ms for Windows to catch its breath.
              5. Actually minimize sidecar. At this point Windows will take
                  a screenshot of the expanded sidecar.
              6. Tell sidecar to shrink itself again and skip the transition (It won't actually do this
                  yet because it's minimized).
            * When we restore sidecar it's still way off-screen at {x: 99999, y: 99999}
              1. Sidecar will realize it needs to immediately snap back to shrunk,
                  because we told it to do it when it was minimized.
              2. Tell sidecar to start smooth expanding.
              3. Wait 50 ms for sidecar to wake up and snap back to hidden and then start expanding.
              4. Move the window back to where it should be and let the expansion happen.

        */
        this.window?.setPosition(99999, 99999, false);
        // Expand without transition.
        if (this.window) {
          SetHiddenChannel.createSender(this.window.webContents)(false, true);
        }
        setTimeout(() => {
          this.window?.minimize();
          // Shrink without transition.
          if (this.window) {
            SetHiddenChannel.createSender(this.window.webContents)(true, true);
          }
        }, 100);
      }
    } else {
      this.window?.setBrowserView(this.currentBrowserView?.browserView ?? null);

      // On occasion, the BrowserView will be invisible unless its bounds are
      // reset like this. I don't know why.
      this.currentBrowserView?.browserView.setBounds(
        this.currentBrowserView.boundsCalculator(this.workArea)
      );
    }
  }

  // BrowserViews are detached during open / close animation because they cannot
  // be animated with the rest of the content
  setBrowserView(
    browserView: BrowserView,
    boundsCalculator: (workArea: Rectangle) => Rectangle
  ) {
    this.currentBrowserView = { browserView, boundsCalculator };

    if (!this.isWindowHidden && !this.transitionInProgress) {
      this.window?.setBrowserView(browserView);

      this.currentBrowserView.browserView.setBounds(
        this.currentBrowserView.boundsCalculator(this.workArea)
      );
    }
  }

  removeBrowserView() {
    this.currentBrowserView = null;

    this.window?.setBrowserView(null);
  }

  handleActions(message: EventToApp) {
    if (message.type === Actions.NEW_APP_INSTALL) {
      StoreManager.setReactStoreValue(
        StoreKey.NEW_APP_LOADING,
        message.payload as string
      );
    }
    if (message.type === Actions.APP_INSTALLED) {
      EventManager.track(
        EventType.INSTALL_APP,
        EventScreen.EXPLORE_APPS,
        message.payload as EventMetadata
      );
      openChannelManager.updateInstalledApps();
    }
  }

  sendLocalServerData(data: string) {
    if (this.window) {
      DevServerUpChannel.createSender(this.window.webContents)(data.toString());
    }
  }

  destroy() {
    this.window?.destroy();
  }
}

export const windowManager = new WindowManager();
