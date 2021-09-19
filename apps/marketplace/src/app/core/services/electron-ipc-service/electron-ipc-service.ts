import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root"
})
export class ElectronService {
  getElectronConnection() {
    return (<any>window).electron;
  }

  async getOpenChannelCredentials() {
    return await (<any>window).electron.getOpenChannelCreds();
  }
}
