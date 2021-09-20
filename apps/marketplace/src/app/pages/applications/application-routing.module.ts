import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";

import { AppSearchComponent } from "./app-search/app-search.component";

const routes: Routes = [
  {
    path: "browse",
    children: [
      {
        path: ":filterId/:valueId",
        component: AppSearchComponent,
        data: { title: "Search apps" }
      },
      {
        path: "",
        component: AppSearchComponent,
        data: { title: "Search apps" }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApplicationsRoutingModule {}
