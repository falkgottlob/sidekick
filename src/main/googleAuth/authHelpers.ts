import { DisplayUserInfo, GooglePersonResponse } from "@/renderer/types";

export const extractUserInfo = (
  personResponse: GooglePersonResponse
): DisplayUserInfo => {
  let userInfo = {
    userName: "",
    userEmail: ""
  };
  if (personResponse) {
    userInfo.userName = `${personResponse.names[0]?.givenName} ${personResponse.names[0]?.familyName}`;
    userInfo.userEmail = personResponse.emailAddresses[0]?.value;
  }
  return userInfo;
};
