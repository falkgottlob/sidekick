import { EventManager } from "../../managers";
import { EventScreen, EventType } from "@sidekick/sidekick-utils";

export const sendAuthEvent = () => {
  // TODO: create logic to choose between Google/Microsoft based on IAM auth impmentation
  EventManager.track(EventType.LOGIN, EventScreen.LOGIN, {
    auth_method: "google"
  });
};
