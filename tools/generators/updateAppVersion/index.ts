import { Tree } from "@nrwl/devkit";

interface UpdateAppVersionOptions {
  cleanVersion: boolean;
}
// eslint-disable-next-line import/no-default-export
export default async function (tree: Tree, options: UpdateAppVersionOptions) {
  const filePath = `apps/sidekick/src/static/constants.ts`;
  const contents = tree.read(filePath);

  const appVersion = process.env.npm_package_version;
  const from = /export const SIDEKICK_VERSION = ".*"/g;
  const to = `export const SIDEKICK_VERSION = "${
    !options.cleanVersion ? appVersion : "DEV-VERSION"
  }"`;
  const updatedText = contents.toString().replace(from, to);

  tree.write(filePath, Buffer.from(updatedText));
}
