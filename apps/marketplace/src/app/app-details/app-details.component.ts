import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Component, Input } from "@angular/core";
import { Actions, OpenChannelCredentials } from "@commure/sidekick-utils";
import { ElectronService } from "@core/services/electron-ipc-service/electron-ipc-service";
import { EventService } from "@core/services/event.service";
import {
  OwnershipService,
  OwnershipModelResponse,
  AppModelResponse
} from "@openchannel/angular-common-services";
import { Observable, of } from "rxjs";
import { catchError } from "rxjs/operators";

export interface AppDisplayDetails {
  id: string;
  name: string;
  summary: string;
  categories?: string[];
  icon?: string;
  model: AppModelResponse;
  installed?: boolean;
}

@Component({
  selector: "sidekick-app-details",
  templateUrl: "./app-details.component.html",
  styleUrls: ["./app-details.component.scss"]
})
export class AppDetailsComponent {
  @Input() apps: AppDisplayDetails[];

  openChannelCredentials: undefined | OpenChannelCredentials;

  constructor(
    electronService: ElectronService,
    private eventService: EventService,
    private ownershipService: OwnershipService
  ) {
    electronService.getOpenChannelCredentials().then(res => {
      this.openChannelCredentials = res;
    });
  }

  private handleInstallError<T>(result?: T) {
    return (error: any): Observable<T> => {
      // TODO: We need to handle other install errors and find a way to roll back the install (more info: https://support.openchannel.io/guides/order-based-app-install-flow/#order-based-vs-ownership-based-flows)
      if (error.status === 409) {
        console.error(
          `Install failed: This app is already installed for the current user, ${error.message}`
        );
      } else {
        console.error(`Install failed: ${error.message}`);
      }
      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }

  sendInstallRequest(app: AppDisplayDetails) {
    const body = {
      appId: app.id,
      modelId: app.model.modelId
    };
    return this.ownershipService
      .installOwnership(
        body,
        new HttpHeaders({
          "x-handle-error": "403, 500",
          Authorization: `Bearer ${this.openChannelCredentials.accessToken}`
        })
      )
      .pipe(catchError(this.handleInstallError([])));
  }

  install(app: AppDisplayDetails) {
    this.sendInstallRequest(app).subscribe((res: OwnershipModelResponse) => {
      //TODO: Will need to grab res.ownershipId in order to uninstall apps
      if (res instanceof Object) {
        window.alert(`You installed the app with appId: ${res.appId}`);
        app.installed = true;
        this.eventService.dispatchAction(Actions.APP_INSTALLED);
      }
    });
  }
}
