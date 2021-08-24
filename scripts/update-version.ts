import * as fs from "fs";
import replace, { ReplaceResult } from "replace-in-file";

const file = fs.readFileSync("./package.json", "utf-8");
const packageJson = JSON.parse(file);

const replaceString = `export const SIDEKICK_VERSION = "${
  packageJson.version as string
}"`;

const options = {
  files: "./src/main/constants.ts",

  from: /export const SIDEKICK_VERSION = "DEV-VERSION"/g,
  to: replaceString
};

(async () => {
  try {
  const changedFiles = await replace.replaceInFile(options);
  console.log("Modified files: ", changedFiles.join(", "));
  } catch (error) {
    console.error("Error: ", error);
  }
})();
