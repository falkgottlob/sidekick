import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class ElectronService {
  getElectronConnection() {
    return window.electron;
  }

  async getOpenChannelCredentials() {
    return await window.electron.getOpenChannelCreds();
  }

  async downloadAppZip(bundle: string, appId: string, version: number) {
    return (await window.electron.downloadAppZip(
      bundle,
      appId,
      version
    )) as boolean;
  }
}
