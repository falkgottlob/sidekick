import fs from "fs";
// import { randomInt } from "crypto";

export function summarizeFilesInDirectorySync(directory) {
    return fs.readdirSync(directory).map(fileName => ({
      directory,
      fileName
    }));
  }

// export const editFiles = async () => {
//     const mockDataFolderPath = __dirname + "/mockData";
//     console.log("TRYING TO OPEN FILE");
//     const pathToFile = mockDataFolderPath + "/assets/index.7f10520a.js.map";
//     console.log("editFiles -> pathToFile", pathToFile);
//     await fs.open(pathToFile, "a", function (err, fd) {
//         console.log("IN EDIT FILE");
//         if (err) {
//         console.log("Cant open file");
//         } else {
//         const randomString = randomInt(12).toString();
//         fs.write(fd, randomString, (err, bytes) => {
//             if (err) {
//             console.log(err.message);
//             }
//         });
//         }
//     });
// };