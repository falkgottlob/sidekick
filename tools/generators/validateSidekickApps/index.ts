import crypto from "crypto";
import fs from "fs";
import path from "path";

const getAllFiles = (dirPath, arrayOfFiles = []) => {
  const files = fs.readdirSync(dirPath);

  files.forEach(function (file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      arrayOfFiles.push({ file, fullPath: path.join(dirPath, "/", file) });
    }
  });
  // arrayOfFiles is ordered alphabetically
  return arrayOfFiles;
};

export const createHash = valueToHash => {
  const hash = crypto.createHash("sha256");
  hash.update(valueToHash);
  return hash.digest("hex");
};

export const hashAppFiles = path => {
  const hashPairsToSave = [];
  try {
    const files = getAllFiles(path);
    files.forEach(filePath => {
      let file_buffer = fs.readFileSync(filePath.fullPath);
      const hex = createHash(file_buffer);
      hashPairsToSave.push({ file: filePath.file, hash: hex });
    });
  } catch (err) {
    console.error(err);
  }
  return JSON.stringify(hashPairsToSave);
};

export default async function (_, schema: { filePath: string }) {
  const appFileHashes = hashAppFiles(schema.filePath);
  const appHash = createHash(appFileHashes);
  console.log(appHash);
}
