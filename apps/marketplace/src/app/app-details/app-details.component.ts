import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Component, Input } from "@angular/core";
import { Actions, OpenChannelCredentials } from "@commure/sidekick-utils";
import { ElectronService } from "@core/services/electron-ipc-service/electron-ipc-service";
import { EventService } from "@core/services/event.service";
import { OwnershipService } from "@openchannel/angular-common-services";
import { Observable, of } from "rxjs";
import { catchError } from "rxjs/operators";

export interface AppDisplayDetails {
  id: string;
  name: string;
  summary: string;
  categories?: string[];
  icon?: string;
}

@Component({
  selector: "sidekick-app-details",
  templateUrl: "./app-details.component.html",
  styleUrls: ["./app-details.component.scss"]
})
export class AppDetailsComponent {
  @Input() apps: AppDisplayDetails[];

  electronCreds: undefined | OpenChannelCredentials;

  constructor(
    private electronService: ElectronService,
    private eventService: EventService,
    private http: HttpClient,
    private ownershipService: OwnershipService
  ) {
    electronService.getOpenChannelCredentials().then(res => {
      this.electronCreds = res;
    });
  }

  private handleError<T>(operation = "operation", result?: T) {
    return (error: any): Observable<T> => {
      // TODO: send the error to remote logging infrastructure
      console.error(`${operation} failed: ${error.message}`);
      // Let the app keep running by returning an empty result.
      return of(result as T);
    };
  }

  sendInstallRequest() {
    console.log(
      "AppDetailsComponent -> sendInstallRequest -> electron",
      this.electronCreds
    );
    const body = {
      appId: "609347923adf1b1416b2cf11",
      modelId: "609347923adf1b1416b2cf0f"
    };
    return this.ownershipService
      .installOwnership(
        body,
        new HttpHeaders({
          "x-handle-error": "403, 500",
          Authorization: `Bearer ${this.electronCreds.accessToken}`
        })
      )
      .pipe(catchError(this.handleError("sendInstallRequest", [])));
  }

  install() {
    this.sendInstallRequest().subscribe(res => {
      console.log("INSTALL REQUEST", res);
    });
    // TODO: add install functionality PLAT2-7853
    this.eventService.dispatchAction(Actions.APP_INSTALLED);
    window.alert("We need to install!");
  }
}
