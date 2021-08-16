import { extractUserInfo } from "../authHelpers";
import { DisplayUserInfo, GooglePersonResponse } from "@/renderer/types";

describe("extractUserInfo", () => {
  const formattedResult: DisplayUserInfo = {
    userName: "Bobick Diaz",
    userEmail: "bobick@cutedogs.com",
    googleUserId: "1092someString830847"
  };
  const googleResultData: GooglePersonResponse = {
    resourceName: "people/1092someString830847",
    eTag: "%EgcBAgksometagDhYZkZ5NENzcz0=",
    names: [
      {
        // @ts-ignore Object constructor
        metadata: [Object],
        displayName: "Bobick Diaz",
        familyName: "Diaz",
        givenName: "Bobick",
        displayNameLastFirst: "Diaz, Bobick",
        unstructuredName: "Bobick Diaz"
      },
      {
        // @ts-ignore Object constructor
        metadata: [Object],
        displayName: "Bobick Diaz",
        familyName: "Diaz",
        givenName: "Bobick",
        displayNameLastFirst: "Bobick Diaz",
        unstructuredName: "Bobick Diaz"
      }
    ],
    // @ts-ignore Object constructor
    emailAddresses: [{ metadata: [Object], value: "bobick@cutedogs.com" }]
  };
  const expectedUndefinedUser = {
    userName: "",
    userEmail: "",
    googleUserId: ""
  };
  test("returns expected format given google response", () => {
    const result = extractUserInfo(googleResultData);
    expect(result).toEqual(formattedResult);
  });
  test("does not error on undefined", () => {
    // @ts-ignore: passing in undefined
    const result = extractUserInfo(undefined);
    expect(result).toEqual(expectedUndefinedUser);
  });
  test("handles empty name and email arrays", () => {
    const emptyArrarys = {
      resourceName: "people/1092someString830847",
      eTag: "%EgcBAgksometagDhYZkZ5NENzcz0=",
      names: [],
      emailAddresses: []
    };
    const undefinedResult = {
      userEmail: undefined,
      userName: "undefined undefined",
      googleUserId: "1092someString830847"
    };
    const result = extractUserInfo(emptyArrarys);
    expect(result).toEqual(undefinedResult);
  });
});
