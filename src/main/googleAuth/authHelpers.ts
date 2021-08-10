import { DisplayUserInfo, GooglePersonResponse } from "@/renderer/types";

export const extractUserInfo = (
  personResponse: GooglePersonResponse
): DisplayUserInfo => {
  let userInfo = {
    userName: "",
    userEmail: "",
    userId: ""
  };
  if (personResponse) {
    userInfo.userName = `${personResponse.names[0]?.givenName} ${personResponse.names[0]?.familyName}`;
    userInfo.userEmail = personResponse.emailAddresses[0]?.value;
    userInfo.userId = personResponse.resourceName;
  }
  return userInfo;
};
