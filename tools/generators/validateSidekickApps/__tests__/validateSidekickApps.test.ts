import { hashAppFiles, createHash } from "../index";

const originalFolder = __dirname + "/original";
const contentChangeFolder = __dirname + "/fileContentChange";
const fileChangeFolder = __dirname + "/fileNameChange";

describe("hashAppFiles", function () {
  const mockDataHashed = hashAppFiles(originalFolder);

  test("does not return hashable instance if path is undefined", function () {
    expect(hashAppFiles(undefined)).toBe(undefined);
  });
  test("returns a string", function () {
    expect(typeof mockDataHashed).toBe("string");
  });
});

describe("createHash", function () {
  test("creates hash for any given string", function () {
    const testData = createHash("mock.txt");
    expect(testData).not.toBeNull();
  });
  test("can will return the same hash for the same value", function () {
    const testString = "testingA, {value: one, hash: 197193797132}";
    expect(createHash(testString)).toEqual(createHash(testString));
  });
  test("can will return a different hash for a different value", function () {
    const valueA = "testingA, {value: one, hash: 197193797132}";
    const valueB = "testingB, {value: one, hash: 197193797132}";
    expect(createHash(valueA)).not.toEqual(createHash(valueB));
  });
});

describe("compairing app hashes", function () {
  const originalFiles = hashAppFiles(originalFolder);
  const originalFolderHash = createHash(originalFiles);

  test("returns the same hash for unchanged files", function () {
    const duplicateOriginal = hashAppFiles(originalFolder);
    const secondOriginalHash = createHash(duplicateOriginal);
    expect(originalFolderHash).toEqual(secondOriginalHash);
  });
  test("returns a different hash for file content changes", function(){
    const contentChangeFiles = hashAppFiles(contentChangeFolder);
    const contentChangeHash = createHash(contentChangeFiles);
    expect(originalFolderHash).not.toEqual(contentChangeHash);
  });
  test("returns a different hash for a file name change", function(){
    const fileChangeFiles = hashAppFiles(fileChangeFolder);
    const fileChangeHash = createHash(fileChangeFiles);
    expect(originalFolderHash).not.toEqual(fileChangeHash);
  })
});