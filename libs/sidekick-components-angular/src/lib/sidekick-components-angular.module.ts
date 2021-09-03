import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

defineCustomElements(window);

import { defineCustomElements } from "@sidekick/sidekick-components/loader";

@NgModule({
  imports: [CommonModule]
})
export class SidekickComponentsAngularModule {}
