import child_process from "child_process";
import path from "path";

const rootDir = path.resolve(".");

// current libraries
const currentLibraries = [
  "sidekick-components",
  "sidekick-components-react",
  "sidekick-components-angular"
];

const distDirectory = "./dist/libs";

for (const lib of currentLibraries) {
  const absoluteDistDirectory = path.resolve(
    rootDir,
    `${distDirectory}/${lib}/`
  );
  try {
    child_process.execSync("npm pack", { cwd: absoluteDistDirectory });
  } catch (e) {
    console.error("Could not pack library: ", e.message());
  }
}
