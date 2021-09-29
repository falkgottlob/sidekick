import fetch from "node-fetch";
import admZip from "adm-zip";
import { format } from "url";
import { join } from "path";
import { app } from "electron";

export const downloadZip = (zip: string): Promise<string> => {
  const pathToUserData = app.getPath("userData");
  return new Promise((resolve, reject) => {
    fetch(`https:${zip}`, {
      method: "GET"
    })
      .then(res => {
        res
          .buffer()
          .then(blobFile => {
            console.log("finished dowloading");
            var zip = new admZip(blobFile);
            console.log("zip", zip);
            console.log("start unzip");
            zip.extractAllTo(pathToUserData, true);
            console.log("finished unzip");
            const url = format({
              pathname: join(pathToUserData, "dist/index.html"), // need to find out how this dist is generated, how will we tell between different apps
              protocol: "file:",
              slashes: true
            });
            resolve(url);
          })
          .catch(reject);
      })
      .catch(reject);
  });
};
