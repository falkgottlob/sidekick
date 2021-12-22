/* eslint-disable jest/consistent-test-it */
import { test, expect } from "@playwright/test";
import { ElectronApplication, Page, _electron as electron } from "playwright";

test.describe("Launch App", async () => {
  let electronApp: ElectronApplication;
  let firstWindow: Page;

  test.beforeAll(async () => {
    electronApp = await electron.launch({
      args: ["../../dist/apps/sidekick-electron/main.js"]
    });
    firstWindow = await electronApp.firstWindow();
  });

  test("Check window state", async () => {
    const windowState: {
      isVisible: boolean;
      isDevToolsOpened: boolean;
      isCrashed: boolean;
      // eslint-disable-next-line @typescript-eslint/naming-convention
    } = await electronApp.evaluate(async ({ BrowserWindow }) => {
      const mainWindow = BrowserWindow.getAllWindows()[0];

      const getState = () => ({
        isVisible: mainWindow.isVisible(),
        isDevToolsOpened: mainWindow.webContents.isDevToolsOpened(),
        isCrashed: mainWindow.webContents.isCrashed()
      });

      return new Promise(resolve => {
        if (mainWindow.isVisible()) {
          resolve(getState());
        } else {
          mainWindow.once("ready-to-show", () =>
            setTimeout(() => resolve(getState()), 0)
          );
        }
      });
    });
    expect(windowState.isVisible).toBeTruthy();
    expect(windowState.isDevToolsOpened).toBeFalsy();
    expect(windowState.isCrashed).toBeFalsy();
  });

  test("Check title", async () => {
    const title = await firstWindow.title();
    expect(title).toBe("Sidekick");
  });

  test.afterAll(async () => {
    await electronApp.close();
  });
});
