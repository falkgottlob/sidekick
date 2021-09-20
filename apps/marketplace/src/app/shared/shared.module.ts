import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import {
  OcCommonLibModule,
  OcMarketComponentsModule
} from "@openchannel/angular-common-components";
import { PageTitleComponent } from "@shared/components/page-title/page-title.component";

import { CollapseWithTitleComponent } from "./components/collapse-with-title/collapse-with-title.component";
import { PermissionDirective } from "./directive/permission.directive";
import { ConfirmationModalComponent } from "./modals/confirmation-modal/confirmation-modal.component";
import { CamelCaseToNormalPipe } from "./pipes/camel-case-to-normal.pipe";

@NgModule({
  declarations: [
    ConfirmationModalComponent,
    CamelCaseToNormalPipe,
    PermissionDirective,
    CollapseWithTitleComponent,
    PageTitleComponent
  ],
  imports: [
    CommonModule,
    OcCommonLibModule,
    OcMarketComponentsModule,
    ReactiveFormsModule,
    FormsModule,
    NgbModule,
    NgSelectModule
  ],
  exports: [
    OcCommonLibModule,
    OcMarketComponentsModule,
    CamelCaseToNormalPipe,
    FormsModule,
    PermissionDirective,
    NgbModule,
    CollapseWithTitleComponent,
    PageTitleComponent
  ]
})
export class SharedModule {}
