import { resolve } from "path";

import { hashAppFiles, createHash } from "../index";

const originalFolder = resolve(__dirname, "original");
const contentChangeFolder = resolve(__dirname, "fileContentChange");
const fileChangeFolder = resolve(__dirname, "fileNameChange");

describe("ValidateSidekickApps", () => {
  describe("hashAppFiles", () => {
    const mockDataHashed = hashAppFiles(originalFolder);

    it("should return an empty string if given an undefined value", () => {
      expect(hashAppFiles(undefined)).toHaveLength(0);
    });

    it("should be a string", () => {
      expect(typeof mockDataHashed).toBe("string");
    });
  });

  describe("createHash", () => {
    it("should create a hash for any given string", () => {
      const testData = createHash("mock.txt");
      expect(testData).not.toBeNull();
    });

    it("should return the same hash for the same value", () => {
      const testString = "testingA, {value: one, hash: 197193797132}";
      expect(createHash(testString)).toEqual(createHash(testString));
    });

    it("should return a different hash for a different value", () => {
      const valueA = "testingA, {value: one, hash: 197193797132}";
      const valueB = "testingB, {value: one, hash: 197193797132}";
      expect(createHash(valueA)).not.toEqual(createHash(valueB));
    });
  });

  describe("compairing app hashes", () => {
    const originalFiles = hashAppFiles(originalFolder);
    const originalFolderHash = createHash(originalFiles);

    it("should return the same hash for unchanged files", () => {
      const duplicateOriginal = hashAppFiles(originalFolder);
      const secondOriginalHash = createHash(duplicateOriginal);
      expect(originalFolderHash).toEqual(secondOriginalHash);
    });

    it("should return a different hash for file content changes", () => {
      const contentChangeFiles = hashAppFiles(contentChangeFolder);
      const contentChangeHash = createHash(contentChangeFiles);
      expect(originalFolderHash).not.toEqual(contentChangeHash);
    });

    it("should return a different hash for a file name change", () => {
      const fileChangeFiles = hashAppFiles(fileChangeFolder);
      const fileChangeHash = createHash(fileChangeFiles);
      expect(originalFolderHash).not.toEqual(fileChangeHash);
    });
  });
});
