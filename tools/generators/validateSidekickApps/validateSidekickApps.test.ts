jest.mock("fs", () => ({
  readdirSync: jest.fn(),
  statSync: jest.fn()
}));
import { getAllFiles } from "./index";
import fs from "fs";

describe("FileSystem test suite", function () {
  test("Should return the parsed JSON from a file specified as param", function (done) {
    //@ts-ignore
    fs.readdirSync.mockReturnValue([
      "index.ts",
      "plants.json",
      "rainwater.txt"
    ]);
    //@ts-ignore
    fs.statSync.mockReturnValue("index.ts");
    const fileReader = getAllFiles("/plantProject");
    //   const result = fileReader.parseJSONFile("test.json");
    expect(fileReader).toEqual(["index.ts", "plants.json", "rainwater.txt"]);
    done();
  });
});
// describe("ValidateSidekickApps", () => {

//     // describe("getAllFiles", () => {
//     //   it('should unpack all files in a directory', () => {
//     //      const expected = [{file: }]
//     //     expect().toBe("http://test");
//     //   });
//     // });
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
