import { normalizePath, Tree } from "@nrwl/devkit";

export default async function (tree: Tree, schema: any) {
  const filePath = normalizePath(
    "apps/sidekick-electron/src/environments/environment.prod.ts"
  );
  const contents = tree.read(filePath);
  let text = contents.toString();

  const sumoLogUrl = process.env.SUMO_LOG_ENDPOINT || "";

  const fromUrl = /sumoLogUrl: ""/g;
  const toUrl = `sumoLogUrl: "${sumoLogUrl}"`;
  text = text.replace(fromUrl, toUrl);

  tree.write(filePath, Buffer.from(text));
}
