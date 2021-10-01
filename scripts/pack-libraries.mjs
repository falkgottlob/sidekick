//node ./dist/libs/sidekick-components && npm pack

import child_process from "child_process";
import path from "path";
import fs from "fs";

const distZip = `./dist/libs/sidekick-components/commure-sidekick-components-0.0.1.tgz`;
const distDir = `./dist/libs/sidekick-components/`;
const rootDir = path.resolve(".");
const absoluteDistZip = path.resolve(rootDir, distZip);
const absoluteDistDir = path.resolve(rootDir, distDir);

try {
  // remove the zip if it exists
  fs.rmSync(absoluteDistZip);
} catch (e) {
  if (e.code !== "ENOENT") {
    throw e;
  }
}

switch (process.platform) {
  case "darwin":
  case "linux": {
    console.log("hi");
    // child_process.execSync(`npm pack ${distZip} ${distDir}`);
    child_process.execSync("npm pack", { cwd: absoluteDistDir });
    break;
  }
  default: {
    console.error(`bundle is not supported on ${process.platform}`);
    break;
  }
}
