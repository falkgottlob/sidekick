import { autoUpdater, dialog, MessageBoxReturnValue } from "electron";
import { SidekickApplicationUpdater } from "./autoupdate";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
// const events: Record<string, (...args: any[]) => void> = {};

/*jest.mock("electron", () => ({
  autoUpdater: {
    on: jest.fn(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (event: string, handler: (...args: any[]) => void) =>
        (events[event] = handler)
    ),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    emit: jest.fn((event: string, parameter: any) => {
      events[event](parameter);
    }),
    checkForUpdates: jest.fn(),
    quitAndInstall: jest.fn(),
    setFeedURL: jest.fn()
  },
  dialog: {
    showMessageBox: jest.fn().mockResolvedValue(<MessageBoxReturnValue>{
      response: 0,
      checkboxChecked: false
    })
  }
}));*/

/*describe("SidekickApplicationUpdater", () => {
  const sideKickUpdater = new SidekickApplicationUpdater(
    "http://test",
    autoUpdater
  );

  describe("constructor", () => {
    test('set the url property of SidekickApplicationUpdater with "http://test"', () => {
      expect(sideKickUpdater.url).toBe("http://test");
    });
    test("add onError as listener for errors event", () => {
      expect(autoUpdater.on).toBeCalledWith(
        "error",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (sideKickUpdater as any).onError
      );
    });
    test("add onUpdateToBeDownloaded as listener for update-downloaded event", () => {
      expect(autoUpdater.on).toBeCalledWith(
        "update-downloaded",
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (sideKickUpdater as any).onUpdateDownloaded
      );
    });
    test("add 2 events to the event queue", () => {
      expect(Object.keys(events).length).toBe(2);
    });
    test('call setFeedUrl with "http://test" as the url', () => {
      expect(autoUpdater.setFeedURL).toBeCalledWith({
        url: "http://test",
        headers: { "Content-Type": "application/json" },
        serverType: "json"
      });
    });
    test("check for updates using the autoLoader instance calling checkForUpdates()", () => {
      expect(autoUpdater.checkForUpdates).toBeCalled();
    });
  });

  describe("onError handler(listener)", () => {
    const errorMessage = new Error("DANGER WILL ROBINSON");
    console.error = jest.fn();
    autoUpdater.emit("error", errorMessage);
    test("call console error twice", () => {
      expect(console.error).toBeCalledTimes(2);
    });
    test('expect one of the error messages to be called with "DANGER WILL ROBINSON"', () => {
      expect(console.error).toBeCalledWith(errorMessage);
    });
  });

  describe("onUpdateDownloaded handler(listener)", () => {
    sideKickUpdater.autoUpdater.emit("update-downloaded", null, "win32", "mac");
    test("call showMessageBox with expected parameter", () => {
      expect(dialog.showMessageBox).toBeCalledWith({
        type: "info",
        buttons: ["Restart", "Later"],
        title: "Sidekick Update Found",
        message: undefined,
        detail:
          "A new version has been downloaded. Restart the application to apply the updates."
      });
    });
  });
});*/
