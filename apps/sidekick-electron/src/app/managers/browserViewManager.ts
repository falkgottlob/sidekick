import { join, resolve } from "path";

import { CreateBrowserViewOptions } from "@commure/sidekick-utils";
import { BrowserView, Rectangle } from "electron";

import {
  DEFAULT_WEB_PREFERENCES,
  getAppViewBounds,
  getAuthViewBounds
} from "../utils";
import { windowManager } from "./windowManager";

const APP_VIEW_PRELOAD_PATH = resolve(join(__dirname, "preloadView.js"));

class BrowserViewManager {
  private currentView: {
    browserView: BrowserView;
    boundsCalculator: (workArea: Rectangle) => Rectangle;
  } | null = null;

  get view() {
    return this.currentView?.browserView;
  }

  // Creates a new browser view, closing any existing view first
  create({ type, url, devTools, viewBounds }: CreateBrowserViewOptions) {
    this.close();

    const defaultViewBounds =
      type === "app" ? getAppViewBounds : getAuthViewBounds;

    const boundsCalculator = viewBounds ? () => viewBounds : defaultViewBounds;

    this.currentView = {
      browserView: new BrowserView({
        webPreferences: {
          ...DEFAULT_WEB_PREFERENCES,
          preload: type === "app" ? APP_VIEW_PRELOAD_PATH : undefined,
          devTools
        }
      }),
      boundsCalculator
    };

    this.view?.setAutoResize({ width: false, height: true });
    this.view?.webContents.loadURL(url);
    this.setVisibility(true);

    return this.currentView.browserView;
  }

  // Sets if the BrowserView (if any) should be rendered at the moment
  // e.g. the BrowserView can be invisible while the about app info is open,
  // so we don't lose any user state when switching back from that screen
  setVisibility(visible: boolean) {
    if (visible && this.currentView) {
      windowManager.setBrowserView(
        this.currentView.browserView,
        this.currentView.boundsCalculator
      );
    } else {
      windowManager.removeBrowserView();
    }
  }

  // Set the browser vie bounds manually
  setBounds(bounds: Rectangle) {
    this.currentView?.browserView.setBounds(bounds);
  }

  // Opens developer tools for the current BrowserView (if any)
  openDevTools() {
    this.view?.webContents.openDevTools({ mode: "undocked" });
  }

  // Closes developer tools for the current BrowserView (if any)
  closeDevTools() {
    this.view?.webContents.closeDevTools();
  }

  // Closes the current BrowserView (if any) and removes any reference to it
  close() {
    this.currentView = null;
    windowManager.removeBrowserView();
  }

  // Reloads the page in the current BrowserView (if any)
  reload() {
    this.currentView?.browserView.webContents.reload();
  }
}

export const browserViewManager = new BrowserViewManager();
