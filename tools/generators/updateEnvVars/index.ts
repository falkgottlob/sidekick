import { normalizePath, Tree } from "@nrwl/devkit";
import * as env from "dotenv";

env.config();

interface UpdateEnvVarsOptions {
  cleanEnvs: boolean;
}
// eslint-disable-next-line import/no-default-export
export default async function (tree: Tree, options: UpdateEnvVarsOptions) {
  const filePath = normalizePath(
    "apps/sidekick-electron/src/environments/environment.prod.ts"
  );
  const contents = tree.read(filePath);
  let text = contents.toString();

  const { version } = JSON.parse(
    tree.read(normalizePath("package.json")).toString()
  );

  const variablesToUpdate = {
    version: !options.cleanEnvs ? version : "",
    googleClientId: !options.cleanEnvs ? process.env.GOOGLE_CLIENT_ID : "",
    googleClientSecret: !options.cleanEnvs
      ? process.env.GOOGLE_CLIENT_SECRET
      : "",
    sumoLogUrl: !options.cleanEnvs ? process.env.SUMO_LOG_ENDPOINT : "",
    cloudsmithEntitlementToken: !options.cleanEnvs
      ? process.env.CLOUDSMITH_ENTITLEMENT_TOKEN
      : ""
  };

  for (const [keyToSet, valueToSet] of Object.entries(variablesToUpdate)) {
    const searchRegex = new RegExp(`${keyToSet}: ".*"`, "g");
    const replacementString = `${keyToSet}: "${valueToSet}"`;

    text = text.replace(searchRegex, replacementString);
  }

  tree.write(filePath, Buffer.from(text));
}
