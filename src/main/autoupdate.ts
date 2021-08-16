import { AutoUpdater, dialog, Event } from "electron";

export class SidekickApplicationUpdater {
  readonly autoUpdater: AutoUpdater;
  readonly url: string;

  constructor(url: string, autoUpdater: AutoUpdater) {
    this.url = url;
    this.autoUpdater = autoUpdater;
    this.autoUpdater.setFeedURL({
      url,
      headers: { "Content-Type": "application/json" },
      serverType: "json"
    });
    // Initialize listeners for autoUpdater
    autoUpdater.on("update-downloaded", this.onUpdateDownloaded);
    autoUpdater.on("error", this.onError);
    console.log(
      "SidekickApplicationUpdater has been initialized and starting check for udpates"
    );
    this.checkForUpdates();
  }

  private checkForUpdates() {
    this.autoUpdater.checkForUpdates();
  }

  protected onUpdateDownloaded = async (
    event: Event,
    releaseNotes: string,
    releaseName: string
  ) => {
    const dialogOpts = {
      type: "info",
      buttons: ["Restart", "Later"],
      title: "Sidekick Update Found",
      message: process.platform === "win32" ? releaseNotes : releaseName,
      detail:
        "A new version has been downloaded. Restart the application to apply the updates."
    };
    const { response: dialogResponse } = await dialog.showMessageBox(
      dialogOpts
    );
    if (dialogResponse === 0) {
      this.autoUpdater.quitAndInstall();
    }
  };

  protected onError = (message: Error) => {
    console.error("There was a problem updating the application");
    console.error(message);
  };
}
