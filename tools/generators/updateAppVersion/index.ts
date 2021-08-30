import { Tree } from "@nrwl/devkit";

export default async function (tree: Tree, schema: any) {
  const filePath = `apps/sidekick/src/static/constants.ts`;
  const contents = tree.read(filePath);

  const appVersion = process.env.npm_package_version;
  const from = /export const SIDEKICK_VERSION = "DEV-VERSION"/g;
  const to = `export const SIDEKICK_VERSION = "${appVersion}"`;
  const updatedText = contents.toString().replace(from, to);

  tree.write(filePath, Buffer.from(updatedText));
}
