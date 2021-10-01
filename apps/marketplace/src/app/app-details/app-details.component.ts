import { HttpHeaders } from "@angular/common/http";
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
  summary?: string;
  categories?: string[];
  icon?: string;
  model: AppModelResponse;
  isInstalled: boolean;
  zipFile?: string;
}

@Component({
  selector: "sidekick-app-details",
  templateUrl: "./app-details.component.html",
  styleUrls: ["./app-details.component.scss"]
})
export class AppDetailsComponent {
  @Input() apps: AppDisplayDetails[];

  openChannelCredentials?: OpenChannelCredentials;

  constructor(
    private electronService: ElectronService,
    private eventService: EventService,
    private ownershipService: OwnershipService
  ) {
    electronService
      .getOpenChannelCredentials()
      .then(res => {
        this.openChannelCredentials = res;
      })
      .catch(e => console.error(e));
  }

  private handleInstallError<T>(result?: T) {
    return (error: any): Observable<T> => {
      // TODO: We need to handle other install errors and find a way to roll back the install (PLAT2-8781)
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
    // if (!this.openChannelCredentials) {
    //   throw new Error("missing openChannel credentials");
    // }
    return this.ownershipService
      .installOwnership(
        body,
        new HttpHeaders({
          "x-handle-error": "403, 500"
          // Authorization: `Bearer ${this.openChannelCredentials.accessToken}`
        })
      )
      .pipe(catchError(this.handleInstallError([])));
  }

  install(app: AppDisplayDetails) {
    const testZip =
      "//us1-cdn.openchannel.io/609347493adf1b1416b2ce85/public/614a352597c09f19d3ceb8bc.zip";
    /** TO TEST DOWNLOAD RESPONSE UNCOMMENT THIS
     * this.electronService
      .downloadAppZip(testZip, app.id)
      .then(res => {
        console.log("WoopWoop, back in app store", res);
      })
      .catch(e => console.error(e));
     * * */
    this.sendInstallRequest(app).subscribe((res: OwnershipModelResponse) => {
      // TODO: Will need to grab res.ownershipId in order to uninstall apps (PLAT2-7962)
      if (!Array.isArray(res)) {
        this.electronService
          .downloadAppZip(testZip, app.id)
          .then(res => {
            if (res === "installed") {
              app.isInstalled = true;
              this.eventService.dispatchAction(Actions.APP_INSTALLED);
            }
          })
          .catch(e => console.error(e));
      }
    });
  }
}
