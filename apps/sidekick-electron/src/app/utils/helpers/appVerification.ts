import fetch from "node-fetch";

import {
  hashAppFiles,
  createHash
} from "../../../../../../tools/generators/validateSidekickApps/index";

const AZURE_ENDPOINT =
  "https://sidekickapphashmapping.blob.core.windows.net/sidekick-app-hash-mapping";
// Azure blob maps the version number to the hash associated for that app version
interface ExpectedAzureBlob {
  versions: {
    [versionNumber: string]: string;
  };
}
export const verifyCurrentApp = async (
  path: string,
  safeName: string,
  appVersion: string
): Promise<{ status: string; validHash: boolean }> => {
  let storedAppHash = "";
  const response = await fetch(`${AZURE_ENDPOINT}/${safeName}.json`, {
    method: "GET"
  });
  if (response?.status === 200) {
    const responseData: ExpectedAzureBlob = await response.json();
    if (!responseData.versions[appVersion]) {
      // In case the Sidekick team forgets to update the new version in commure/terraform
      return {
        status: "Missing version number",
        validHash: false
      };
    }
    storedAppHash = responseData.versions[appVersion];
  }
  const hashedFiles = hashAppFiles(path);
  const currentAppHash = createHash(hashedFiles);
  return {
    status: `${response?.status}`,
    validHash: storedAppHash === currentAppHash
  };
};
