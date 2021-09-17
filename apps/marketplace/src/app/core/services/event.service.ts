import { Injectable } from "@angular/core";
import { Actions } from "@commure/sidekick-utils";

@Injectable({
  providedIn: "root"
})
export class EventService {
  dispatchAction(type: Actions, payload?: unknown) {
    window?.electron.sendEventToElectron({ type, payload });
  }
}
