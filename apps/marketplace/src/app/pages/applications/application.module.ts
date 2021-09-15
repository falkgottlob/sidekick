import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { ApplicationsRoutingModule } from "./application-routing.module";
import { AppSearchComponent } from "./app-search/app-search.component";
import { SharedModule } from "@shared/shared.module";
import { OcFormComponentsModule } from "@openchannel/angular-common-components";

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
