import {
  DisplayUserInfo,
  GooglePersonResponse
} from "@sidekick/sidekick-utils";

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
