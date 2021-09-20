import { EventScreen, EventType } from "@commure/sidekick-utils";

import { EventManager } from "../../managers";

export const sendAuthEvent = () => {
  // TODO: create logic to choose between Google/Microsoft based on IAM auth impmentation
  EventManager.track(EventType.LOGIN, EventScreen.LOGIN, {
    auth_method: "google"
  });
};
