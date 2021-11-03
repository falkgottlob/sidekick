import { hashAppFiles, createHash } from "../index";

const mockAPath = __dirname + "/mockA";
const mockBPath = __dirname + "/mockB";
const mockCPath = __dirname + "/mockC";
// const editFiles = async () => {
//   // const mockDataFolderPath = __dirname + "/mockData";
//   console.log("TRYING TO OPEN FILE");
//   const pathToFile = mockDataFolderPath + "/assets/index.7f10520a.js.map";
//   console.log("editFiles -> pathToFile", pathToFile);
//   await fs.open(pathToFile, "a", function (err, fd) {
//       console.log("IN EDIT FILE");
//       if (err) {
//       console.log("Cant open file");
//       } else {
//       const randomString = randomInt(12).toString();
//       fs.write(fd, randomString, (err, bytes) => {
//           if (err) {
//           console.log(err.message);
//           }
//       });
//       }
//   });
// };

describe("hashAppFiles", function () {
  // test("Should return the parsed JSON from a file specified as param", function (done) {
  //   //@ts-ignore
  //   fs.readdirSync.mockReturnValue([
  //     "index.ts",

  //     "plants.json",
  //     "rainwater.txt"
  //   ]);
  //   //@ts-ignore
  //   fs.statSync.mockReturnValue("index.ts");
  //   const fileReader = getAllFiles("/plantProject");
  //   //   const result = fileReader.parseJSONFile("test.json");
  //   expect(fileReader).toEqual(["index.ts", "plants.json", "rainwater.txt"]);
  //   done();
  // });
  const mockDataHashed = hashAppFiles(mockAPath);
  // console.log("mockDataHashed", mockDataHashed, typeof(mockDataHashed))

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
  const mockAFileHashes = hashAppFiles(mockAPath);
  const mockAHash = createHash(mockAFileHashes);
  // console.log("mockDataHashed", mockDataHashed,"+++", originalMockDataHash)

  test("returns the same hash for unchanged files", function () {
    const secondMockA = hashAppFiles(mockAPath);
    const secondMockAHash = createHash(secondMockA);
    expect(mockAHash).toEqual(secondMockAHash);
  });
  test("returns a different hash for file content changes", function(){
    const mockBFileHashes = hashAppFiles(mockBPath);
    const mockBHash = createHash(mockBFileHashes);
    expect(mockAHash).not.toEqual(mockBHash);
  });
  test("returns a different hash for a file name change", function(){
    const mockCFileHashes = hashAppFiles(mockCPath);
    const mockCHash = createHash(mockCFileHashes);
    expect(mockAHash).not.toEqual(mockCHash);
  })
});

  // test("returns a different hash if file content changes", async function () {
  //   // await editFiles();
  //   // const updatedMockData = hashAppFiles(mockAPath);
  //   // const updatedHash = createHash(updatedMockData);
  //   // console.log("updatedHash", updatedHash);
  //   // console.log("Original", originalMockDataHash);
  //   // expect(updatedHash).not.toEqual(originalMockDataHash);
  // });
  // test('the data is peanut butter', done => {
  //   async function callback() {
  //     try {
  //       await editFiles();
  //       const updatedMockData = hashAppFiles(mockAPath);
  //       const updatedHash = createHash(updatedMockData);
  //       console.log("updatedHash", updatedHash);
  //       console.log("Original", originalMockDataHash);
  //       expect(updatedHash).not.toEqual(originalMockDataHash);
  //       done();
  //     } catch (error) {
  //       done(error);
  //     }
  //   }
  //   callback()
  // });

// describe("getAllFiles", () => {

//     function MockFile() { };

//     MockFile.prototype.create = function (name, size, mimeType) {
//         name = name || "mockData";
//         size = size || 1024;
//         mimeType = mimeType || 'inode/directory';

//         function range(count) {
//             var output = "";
//             for (var i = 0; i < count; i++) {
//                 output += "a";
//             }
//             return output;
//         }

//         var blob = new Blob([range(size)], { type: mimeType });
//         //@ts-ignore
//         blob.lastModifiedDate = new Date();
//         //@ts-ignore
//         blob.name = name;

//         return blob;
//     };
//     // mock file test harness
//     describe("Mock file for file upload testing", function () {
//         it("should be defined", function() {
//             var folder = new MockFile();
//             expect(folder).not.toBeNull();
//         });

//         it("should have default values", function() {
//             var mock = new MockFile();
//             var folder = mock.create();
//             expect(folder.name).toBe('mockData');
//             expect(folder.size).toBe(1024);
//         });

//         it("should have specific values", function () {
//             var size = 1024 * 1024 * 2;
//             var mock = new MockFile();
//             var folder = mock.create("pic.jpg", size, "image/jpeg");
//             expect(folder.name).toBe('pic.jpg');
//             expect(folder.size).toBe(size);
//             expect(folder.type).toBe('image/jpeg');
//         });

//         it("should spit out files", function(){
//             var mock = new MockFile();
//             const newFiles = getAllFiles(mock)
//             expect(newFiles).not.toBeNull();
//         })
//     });
// });
