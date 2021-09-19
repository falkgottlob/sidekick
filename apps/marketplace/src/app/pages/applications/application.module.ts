import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { OcFormComponentsModule } from "@openchannel/angular-common-components";
import { SharedModule } from "@shared/shared.module";

import { AppSearchComponent } from "./app-search/app-search.component";
import { ApplicationsRoutingModule } from "./application-routing.module";


@NgModule({
  declarations: [AppSearchComponent],
  imports: [
    CommonModule,
    ApplicationsRoutingModule,
    SharedModule,
    OcFormComponentsModule
  ]
})
export class ApplicationsModule {}
