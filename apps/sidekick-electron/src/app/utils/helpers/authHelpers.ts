import {
  DisplayUserInfo,
  EventType,
  EventScreen,
  GooglePersonResponse
} from "@sidekick/sidekick-utils";
import { EventManager } from "../../managers/event-manager";

export const extractUserInfo = (
  personResponse: GooglePersonResponse
): DisplayUserInfo => {
  const userInfo = {
    userName: "",
    userEmail: ""
  };
  if (personResponse) {
    userInfo.userName = `${personResponse.names[0]?.givenName} ${personResponse.names[0]?.familyName}`;
    userInfo.userEmail = personResponse.emailAddresses[0]?.value;
  }
  return userInfo;
};

export const sendAuthEvent = () => {
  // TODO: create logic to choose between Google/Microsoft based on IAM auth impmentation
  EventManager.track(EventType.LOGIN, EventScreen.LOGIN, {
    auth_method: "google"
  });
};
