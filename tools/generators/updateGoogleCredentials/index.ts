import { normalizePath, Tree } from "@nrwl/devkit";

export default async function (tree: Tree, schema: any) {
  const filePath = normalizePath(
    "apps/sidekick-electron/src/environments/environment.prod.ts"
  );
  const contents = tree.read(filePath);
  let text = contents.toString();

  const clientId = process.env.GOOGLE_CLIENT_ID || "";
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET || "";

  const fromId = /googleClientId: ""/g;
  const toId = `googleClientId: "${clientId}"`;
  text = text.replace(fromId, toId);

  const fromSecret = /googleClientSecret: ""/g;
  const toSecret = `googleClientSecret: "${clientSecret}"`;
  text = text.replace(fromSecret, toSecret);

  tree.write(filePath, Buffer.from(text));
}
