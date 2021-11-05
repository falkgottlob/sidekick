import crypto from "crypto";
import fs from "fs";
import path from "path";

import { Tree } from "@nrwl/devkit";

type FileData = { file: string; fullPath: string };
type FileHashPairs = { file: string; hash: string };

export const getAllFiles = (
  dirPath: string,
  fileData: FileData[] = []
): FileData[] => {
  const files = fs.readdirSync(dirPath);

  files.forEach((file: string) => {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      // recursive action to get all files within nested directories
      fileData = getAllFiles(dirPath + "/" + file, fileData);
    } else {
      fileData.push({ file, fullPath: path.join(dirPath, "/", file) });
    }
  });
  // fileData is ordered alphabetically
  return fileData;
};

export const createHash = (valueToHash: string | Buffer | DataView): string => {
  const hash = crypto.createHash("sha256");
  hash.update(valueToHash);
  return hash.digest("hex");
};

export const hashAppFiles = (path: string): string => {
  if (!path) return "";
  const hashPairsToSave: FileHashPairs[] = [];
  try {
    const files = getAllFiles(path);
    files?.forEach((fileData: FileData) => {
      const fileBuffer = fs.readFileSync(fileData.fullPath);
      const hex = createHash(fileBuffer);
      hashPairsToSave.push({ file: fileData.file, hash: hex });
    });
  } catch (err) {
    console.error(err);
  }
  return JSON.stringify(hashPairsToSave);
};

export default async function (_: Tree, schema: { filePath: string }) {
  const appFileHashes = hashAppFiles(schema.filePath);
  if (!appFileHashes.length) {
    console.log(
      "There was an issue getting the app files, please double check the file path"
    );
    return;
  }
  const appHash = createHash(appFileHashes);
  console.log("Successfully hashed: ", appHash);
}
