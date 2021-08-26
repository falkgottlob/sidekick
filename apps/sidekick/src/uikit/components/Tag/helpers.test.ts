import { Color, IconPosition } from "@uikit/types";
import { getClasses } from "./helpers";

describe("getClasses function", () => {
  const baseClass = "sk-uikit-tag";
  const iconPosition: IconPosition = "left";
  const textColor: Color = "neutral-white";
  const backgroundColor: Color = "primary-400";
  const text = "Tag";

  describe("WHEN tag has text", () => {
    test("SHOULD return the right classes", () => {
      const classes = getClasses({
        backgroundColor,
        baseClass,
        iconPosition,
        text,
        textColor
      });
      expect(
        classes.split(" ").includes(`${baseClass}--only-icon`)
      ).toBeFalsy();
    });
  });

  describe("WHEN tag doesn't have any text", () => {
    test("SHOULD return the right classes", () => {
      const text = "";
      const classes = getClasses({
        backgroundColor,
        baseClass,
        iconPosition,
        text,
        textColor
      });
      expect(
        classes.split(" ").includes(`${baseClass}--only-icon`)
      ).toBeTruthy();
    });
  });
});
