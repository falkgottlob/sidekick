import { Color, IconPosition } from "../../types";
import { getClasses } from "./helpers";

describe("getClasses function", () => {
  const baseClass = "sk-uikit-tag";
  const position: IconPosition = "left";
  const textColor: Color = "neutral-white";
  const backgroundColor: Color = "primary-400";
  const tagText: string = "Tag";

  describe("WHEN tag has text", () => {
    test("SHOULD return the right classes", () => {
      const expected = `${baseClass} ${baseClass}--color-${textColor} ${baseClass}--background-${backgroundColor} ${baseClass}--position-${position}`;
      expect(
        getClasses(backgroundColor, baseClass, position, tagText, textColor)
      ).toBe(expected);
    });
  });

  describe("WHEN tag doesn't have any text", () => {
    test("SHOULD return the right classes", () => {
      const expected = `${baseClass} ${baseClass}--color-${textColor} ${baseClass}--background-${backgroundColor} ${baseClass}--position-${position} ${baseClass}--only-icon`;
      expect(
        getClasses(backgroundColor, baseClass, position, "", textColor)
      ).toBe(expected);
    });
  });
});
