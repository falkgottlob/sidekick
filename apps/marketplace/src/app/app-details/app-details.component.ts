import { Component, Input } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { catchError, takeUntil, tap } from "rxjs/operators";
import { Observable, of, Subject } from "rxjs";
import { Actions } from "@commure/sidekick-utils";
import { EventService } from "@core/services/event.service";
import { environment } from "@env";
import { ElectronService } from "@core/services/electron-ipc-service/electron-ipc-service";

export interface AppDisplayDetails {
  id: string;
  name: string;
  summary: string;
  categories?: string[];
  icon?: string;
}
interface openChannelCreds {
  accessToken: string;
  userID: string;
  csrfToken: {
    token: string;
    cookie: string;
  };
}
@Component({
  selector: "sidekick-app-details",
  templateUrl: "./app-details.component.html",
  styleUrls: ["./app-details.component.scss"]
})
export class AppDetailsComponent {
  @Input() apps: AppDisplayDetails[];

  electronCreds: undefined | openChannelCreds;

  constructor(
    private electronService: ElectronService,
    private eventService: EventService,
    private http: HttpClient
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
    const body = JSON.stringify({
      appId: "614a35c697c09f19d3ceb8d1",
      modelId: "614a35c697c09f19d3ceb8d0"
    });
    return this.http
      .post(`${environment.apiUrl}v2/ownership/install`, body, 
       { 
        headers:{
          Authorization: `Bearer ${this.electronCreds.accessToken}`,
          "X-CSRF-TOKEN": this.electronCreds.csrfToken.token
        }
       })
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
