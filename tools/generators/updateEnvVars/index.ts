import { normalizePath, Tree } from "@nrwl/devkit";

export default async function (tree: Tree, schema: any) {
  const filePath = normalizePath(
    "apps/sidekick-electron/src/environments/environment.prod.ts"
  );
  const contents = tree.read(filePath);
  let text = contents.toString();

  const { version } = JSON.parse(
    tree.read(normalizePath("package.json")).toString()
  );

  const variablesToUpdate = {
    version,
    googleClientId: process.env.GOOGLE_CLIENT_ID,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET,
    sumoLogUrl: process.env.SUMO_LOG_ENDPOINT
  };

  for (const [keyToSet, valueToSet] of Object.entries(variablesToUpdate)) {
    const searchRegex = new RegExp(`${keyToSet}: ""`, "g");
    const replacementString = `${keyToSet}: "${valueToSet}"`;

    text = text.replace(searchRegex, replacementString);
  }

  tree.write(filePath, Buffer.from(text));
}
