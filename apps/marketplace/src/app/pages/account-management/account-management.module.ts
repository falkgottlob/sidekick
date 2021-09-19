import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import {
  OcFormComponentsModule,
  OcManagementComponentsModule,
  OcAuthComponentsModule
} from "@openchannel/angular-common-components";
import { SharedModule } from "@shared/shared.module";
import { InfiniteScrollModule } from "ngx-infinite-scroll";

import { AccountManagementRoutingModule } from "./account-management-routing";
import { MyAppsComponent } from "./my-apps/my-apps.component";
import { CompanyDetailsComponent } from "./my-company/company-details/company-details.component";
import { ManagementComponent } from "./my-company/management/management.component";
import { MyCompanyComponent } from "./my-company/my-company.component";
import { GeneralProfileComponent } from "./my-profile/general/general-profile.component";
import { MyProfileComponent } from "./my-profile/my-profile.component";


@NgModule({
  declarations: [
    MyProfileComponent,
    GeneralProfileComponent,
    MyAppsComponent,
    ManagementComponent,
    MyCompanyComponent,
    CompanyDetailsComponent
  ],
  imports: [
    CommonModule,
    AccountManagementRoutingModule,
    SharedModule,
    InfiniteScrollModule,
    OcFormComponentsModule,
    OcManagementComponentsModule,
    OcAuthComponentsModule,
    OcAuthComponentsModule
  ]
})
export class AccountManagementModule {}
