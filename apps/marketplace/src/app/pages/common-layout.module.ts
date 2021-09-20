import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { SharedModule } from "@shared/shared.module";

import { CommonLayoutRoutingModule } from "./common-layout-routing.module";
import { CommonLayoutComponent } from "./common-layout.component";
import { FooterComponent } from "./template/footer/footer.component";
import { HeaderComponent } from "./template/header/header.component";

@NgModule({
  declarations: [CommonLayoutComponent, HeaderComponent, FooterComponent],
  imports: [CommonModule, CommonLayoutRoutingModule, SharedModule, NgbModule]
})
export class CommonLayoutModule {}
