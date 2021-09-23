import { DragDropModule } from "@angular/cdk/drag-drop";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { HttpConfigInterceptor } from "@core/interceptors/httpconfig.interceptor";
import { HttpErrorInterceptor } from "@core/interceptors/httperror.interceptor";
import { FileService } from "@core/services/file.service";
import { OcAppsSearchService } from "@core/services/oc-apps-search.service";
import { environment } from "@env";
import { LoadingBarModule } from "@ngx-loading-bar/core";
import {
  OcAppCategoriesModule,
  FileUploaderService
} from "@openchannel/angular-common-components";
import { AppsSearchService } from "@openchannel/angular-common-components/src/lib/form-components";
import {
  CustomHttpClientXsrfModule,
  OcCommonServiceModule
} from "@openchannel/angular-common-services";
import { SharedModule } from "@shared/shared.module";
import { OAuthModule } from "angular-oauth2-oidc";
import { ToastrModule } from "ngx-toastr";

import { AppDetailsComponent } from "./app-details/app-details.component";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { HomeComponent } from "./home/home.component";
import { NotFoundComponent } from "./not-found/not-found.component";
import { SidekickComponentsAngularModule } from "@commure/sidekick-components-angular";

function getApiUrl(): string {
  if (environment.enableProxy) {
    return `${window.origin}/client-api/`;
  }
  return environment.apiUrl;
}

export const OC_API_URL = getApiUrl();

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NotFoundComponent,
    AppDetailsComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    HttpClientModule,
    AppRoutingModule,
    BrowserModule,
    BrowserAnimationsModule,
    OcCommonServiceModule.forRoot(OC_API_URL),
    DragDropModule,
    ToastrModule.forRoot(),
    OAuthModule.forRoot(),
    CustomHttpClientXsrfModule.withOptions({
      headerName: "X-CSRF-TOKEN",
      apiUrl: OC_API_URL
    }),
    SharedModule,
    OcAppCategoriesModule,
    LoadingBarModule,
    SidekickComponentsAngularModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true
    },
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true },
    { provide: FileUploaderService, useClass: FileService },
    { provide: AppsSearchService, useClass: OcAppsSearchService }
  ],
  bootstrap: [AppComponent],
  entryComponents: []
})
export class AppModule {}
