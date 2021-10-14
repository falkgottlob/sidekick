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
  bundle?: string;
  isLoading?: boolean;
  version: number;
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

  private handleInstallError<T>(app: AppDisplayDetails, result?: T) {
    app.isLoading = false;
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
    if (!this.openChannelCredentials) {
      throw new Error("missing openChannel credentials");
    }
    return this.ownershipService
      .installOwnership(
        body,
        new HttpHeaders({
          "x-handle-error": "403, 500",
          Authorization: `Bearer ${this.openChannelCredentials.accessToken}`
        })
      )
      .pipe(catchError(this.handleInstallError(app, [])));
  }

  install(app: AppDisplayDetails) {
    app.isLoading = true;
    if (!app.bundle) {
      window.alert(
        `${app.name} cannot be installed because it is missing a bundled file`
      );
      app.isLoading = false;
      throw new Error(`${app.name} (id: ${app.id}) is missing a bundle`);
    }
    this.sendInstallRequest(app).subscribe(
      async (res: OwnershipModelResponse) => {
        // TODO: Will need to grab res.ownershipId in order to uninstall apps (PLAT2-7962)
        if (!Array.isArray(res)) {
          this.eventService.dispatchAction(
            Actions.NEW_APP_INSTALL,
            `${app.name}`
          );
          try {
            const downloadResult = await this.electronService.downloadAppZip(
              app.bundle,
              app.id
            );
            if (downloadResult === "installed") {
              app.isInstalled = true;
              app.isLoading = false;
              this.eventService.dispatchAction(Actions.APP_INSTALLED, {
                name: app.name,
                categories: app.categories,
                version: app.version
              });
            }
          } catch (e) {
            app.isLoading = false;
            console.error(e);
          }
        }
      }
    );
  }
}
