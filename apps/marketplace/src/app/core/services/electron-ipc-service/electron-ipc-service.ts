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

  async downloadAppZip(zip: string, appId: string) {
    return await window.electron.downloadAppZip(zip, appId);
  }
}
