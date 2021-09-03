import { extractUserInfo } from "../utils/helpers/authHelpers";
import {
  DisplayUserInfo,
  GooglePersonResponse
} from "@sidekick/sidekick-utils";

jest.mock("../../environments/environment", () => ({
  environment: {
    production: false,
    version: "1.0.0",

    // These properties should reference `process.env` for development builds.
    googleClientId: process.env.GOOGLE_CLIENT_ID,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
    sumoLogUrl: process.env.SUMO_LOG_ENDPOINT
  }
}));
jest.mock("../events/electron.events", () => ({
  ElectronEvents: {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    clearAuthWindow: () => {},
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    removeSetBrowserView: () => {}
  }
}));

describe("extractUserInfo", () => {
  const formattedResult: DisplayUserInfo = {
    userName: "Bobick Diaz",
    userEmail: "bobick@cutedogs.com"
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
    userEmail: ""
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
    const emptyArrays = {
      resourceName: "people/1092someString830847",
      eTag: "%EgcBAgksometagDhYZkZ5NENzcz0=",
      names: [],
      emailAddresses: []
    };
    const undefinedResult = {
      userEmail: undefined,
      userName: "undefined undefined"
    };
    const result = extractUserInfo(emptyArrays);
    expect(result).toEqual(undefinedResult);
  });
});
