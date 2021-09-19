import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuthGuard } from "@core/guards/auth.guard";

import { MyAppsComponent } from "./my-apps/my-apps.component";
import { MyCompanyComponent } from "./my-company/my-company.component";
import { MyProfileComponent } from "./my-profile/my-profile.component";


const routes: Routes = [
  {
    path: "profile",
    component: MyProfileComponent,
    canActivate: [AuthGuard],
    data: { title: "My profile" }
  },
  {
    path: "apps",
    component: MyAppsComponent,
    canActivate: [AuthGuard],
    data: { title: "Manage apps" }
  },
  {
    path: "company",
    component: MyCompanyComponent,
    canActivate: [AuthGuard],
    data: { title: "My company" }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountManagementRoutingModule {}
