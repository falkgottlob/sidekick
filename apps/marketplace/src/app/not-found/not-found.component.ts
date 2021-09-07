import { Component } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: "sidekick-not-found",
  templateUrl: "./not-found.component.html",
  styleUrls: ["./not-found.component.scss"]
})
export class NotFoundComponent {
  constructor(private router: Router) {}

  goToHomePage() {
    this.router.navigate(["/"]).then(() => window.scrollTo(0, 0));
  }
}
