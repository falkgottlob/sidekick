import fetch from "node-fetch";
import {hashAppFiles, createHash} from "../../../../../../tools/generators/validateSidekickApps/index"

const AZURE_ENDPOINT = "someString"
export const verifyCurrentApp = (path: string, appName: string, appVersion: string) => {
    
    console.log("IN VERIFY", path, appName, appVersion)
    let storedAppHash = "hashFetchedFromAzure";
    /*
    The azure blob should look like this:
    {
    "dev-app": {
        "versions": {
        "0.0.1": "103808j230..."
        }
    }
    }
    */
    const response = await fetch(AZURE_ENDPOINT);
    if (response.status === 200) {
        const responseData = await response.json();
        storedAppHash = responseData[appName].versions[appVersion];
    }
    const hashedFiles =  hashAppFiles(path)
    const currentAppHash = createHash(hashedFiles)

    return storedAppHash === currentAppHash
}