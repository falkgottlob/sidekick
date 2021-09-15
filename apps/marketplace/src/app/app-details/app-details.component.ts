import { Component, Input } from "@angular/core";

export interface AppDisplayDetails {
  id: string;
  name: string;
  summary: string;
  categories?: string[];
  icon?: string;
}

@Component({
  selector: "sidekick-app-details",
  templateUrl: "./app-details.component.html",
  styleUrls: ["./app-details.component.scss"]
})
export class AppDetails {
  @Input() apps: AppDisplayDetails[];

  install(): void {
    // TODO: add install functionality PLAT2-7853
    window.alert("We need to install!");
  }
}
