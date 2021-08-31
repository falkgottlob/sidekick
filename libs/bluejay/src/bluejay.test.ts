import { fibonacci } from "./index";

describe("regarding to fibonacci into bluejay", () => {
  it("should print fibonacci of 3", () => {
    expect(fibonacci(3)).toEqual(2);
  });
  it("should print fibonacci of 6", () => {
    expect(fibonacci(6)).toEqual(8);
  });
});
