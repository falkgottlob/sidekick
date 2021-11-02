import { CreateBrowserViewOptions } from "@commure/sidekick-utils";
import { BrowserView } from "electron";

import {
  DEFAULT_WEB_PREFERENCES,
  getAppViewBounds,
  getAuthViewBounds
} from "../utils";
import { browserViewManager } from "./browserViewManager";
import { windowManager } from "./windowManager";

jest.mock("./windowManager", () => ({
  windowManager: {
    removeBrowserView: jest.fn(),
    setBrowserView: jest.fn()
  }
}));

jest.mock("../utils/index.ts", () => ({
  DEFAULT_WEB_PREFERENCES: { test_preferences: true },
  getAppViewBounds: jest.fn(),
  getAuthViewBounds: jest.fn()
}));

const mockBrowserView = {
  setAutoResize: jest.fn(),
  webContents: {
    loadURL: jest.fn(),
    openDevTools: jest.fn(),
    closeDevTools: jest.fn(),
    reload: jest.fn()
  }
};

jest.mock("electron", () => ({
  BrowserView: jest.fn(() => mockBrowserView)
}));

beforeEach(() => {
  jest.clearAllMocks();
});

const createArgs: CreateBrowserViewOptions = {
  type: "app",
  url: "example.org"
};

describe("BrowserViewManager", () => {
  describe("#create", () => {
    it("should create a BrowserView", () => {
      browserViewManager.create(createArgs);

      expect(BrowserView).toBeCalledWith(
        expect.objectContaining({
          webPreferences: expect.objectContaining(DEFAULT_WEB_PREFERENCES)
        })
      );
    });

    it("should pass devTools to the BrowserView", () => {
      browserViewManager.create({
        ...createArgs,
        devTools: true
      });

      expect(BrowserView).toBeCalledWith(
        expect.objectContaining({
          webPreferences: expect.objectContaining({ devTools: true })
        })
      );
    });

    it("should load the given URL", () => {
      browserViewManager.create(createArgs);

      expect(mockBrowserView.webContents.loadURL).toBeCalledWith("example.org");
    });

    it("should set autoResize to true for height and false for width", () => {
      browserViewManager.create(createArgs);

      expect(mockBrowserView.setAutoResize).toBeCalledWith({
        width: false,
        height: true
      });
    });

    it("should set the active browser view", () => {
      browserViewManager.create(createArgs);

      expect(windowManager.setBrowserView).toBeCalledWith(
        mockBrowserView,
        getAppViewBounds
      );
    });

    describe("when the type is auth", () => {
      it("should set the active browser view with the auth bounds", () => {
        browserViewManager.create({ ...createArgs, type: "auth" });

        expect(windowManager.setBrowserView).toBeCalledWith(
          mockBrowserView,
          getAuthViewBounds
        );
      });
    });
  });

  describe("#setVisibility", () => {
    beforeEach(() => {
      browserViewManager.create(createArgs);
    });

    it("should remove the active BrowserView from WindowManager when setting to false", () => {
      expect(windowManager.removeBrowserView).toBeCalled();
    });

    it("should set the active BrowserView on WindowManager when setting to true", () => {
      expect(windowManager.setBrowserView).toBeCalledWith(
        mockBrowserView,
        getAppViewBounds
      );
    });
  });

  describe("#openDevTools", () => {
    beforeEach(() => {
      browserViewManager.create(createArgs);
    });

    it("should tell the current view to open the developer tools in undocked mode", () => {
      browserViewManager.openDevTools();

      expect(mockBrowserView.webContents.openDevTools).toBeCalledWith({
        mode: "undocked"
      });
    });
  });

  describe("#closeDevTools", () => {
    beforeEach(() => {
      browserViewManager.create(createArgs);
    });

    it("should tell the current view to close the developer tools", () => {
      browserViewManager.closeDevTools();

      expect(mockBrowserView.webContents.closeDevTools).toBeCalled();
    });
  });

  describe("#reload", () => {
    beforeEach(() => {
      browserViewManager.create(createArgs);
    });

    it("should tell the current view to reload", () => {
      browserViewManager.reload();

      expect(mockBrowserView.webContents.reload).toBeCalled();
    });
  });

  describe("#close", () => {
    beforeEach(() => {
      browserViewManager.create(createArgs);
    });

    it("should remove the current browser view", () => {
      browserViewManager.close();

      expect(windowManager.removeBrowserView).toBeCalled();
    });
  });

  describe(".view", () => {
    it("should return the BrowserView", () => {
      browserViewManager.create(createArgs);

      expect(browserViewManager.view).toBe(mockBrowserView);
    });

    it("should return undefined if there is no BrowserView", () => {
      browserViewManager.close();

      expect(browserViewManager.view).toBeUndefined();
    });
  });
});
