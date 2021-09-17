import { Component, Input } from "@angular/core";
import { EventService } from "@core/services/event.service";
import { Actions } from "@commure/sidekick-utils";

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
export class AppDetailsComponent {
  @Input() apps: AppDisplayDetails[];

  constructor(private eventService: EventService) {}

  install(): void {
    // TODO: add install functionality PLAT2-7853
    this.eventService.dispatchAction(Actions.APP_INSTALLED);
    window.alert("We need to install!");
  }
}
