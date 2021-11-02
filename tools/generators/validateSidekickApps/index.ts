import crypto from "crypto";
import fs from "fs";
import path from "path";

type FileData = { file: string; fullPath: string };

export const getAllFiles = (dirPath: string, fileData = []): FileData[] => {
  const files = fs.readdirSync(dirPath);

  files?.forEach((file: string) => {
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
  if (!path) return
  const hashPairsToSave = [];
  try {
    const files = getAllFiles(path);
    files?.forEach((fileData: FileData) => {
      let file_buffer = fs.readFileSync(fileData.fullPath);
      const hex = createHash(file_buffer);
      hashPairsToSave.push({ file: fileData.file, hash: hex });
    });
  } catch (err) {
    console.error(err);
  }
  return JSON.stringify(hashPairsToSave);
};

export function summarizeFilesInDirectorySync(directory) {
  return fs.readdirSync(directory).map(fileName => ({
    directory,
    fileName,
  }));
}

export default async function (_, schema: { filePath: string }) {
  const appFileHashes = hashAppFiles(schema.filePath);
  const appHash = createHash(appFileHashes);
  console.log("Successfully hashed: ", appHash);
}
