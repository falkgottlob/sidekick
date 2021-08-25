import {
  ButtonIconPosition,
  ButtonSize,
  ButtonTheme,
  ButtonType
} from "@uikit/types";
import { getClasses } from "./helpers";

describe("getClasses function", () => {
  const baseClass = "sk-uikit-button";
  const size: ButtonSize = "medium";
  const position: ButtonIconPosition = "left";
  const buttonType: ButtonType = "secondary";
  const buttonTheme: ButtonTheme = "light";

  describe("WHEN button has text", () => {
    test("SHOULD return the right classes", () => {
      const expected = `${baseClass} ${baseClass}--size-${size} ${baseClass}--type-${buttonType} ${baseClass}--position-${position} ${baseClass}--theme-${buttonTheme}`;
      expect(
        getClasses(
          baseClass,
          buttonType,
          size,
          position,
          "Click Me!",
          buttonTheme
        )
      ).toBe(expected);
    });
  });

  describe("WHEN button doesn't have any text", () => {
    test("SHOULD return the right classes", () => {
      const expected = `${baseClass} ${baseClass}--size-${size} ${baseClass}--type-${buttonType} ${baseClass}--position-${position} ${baseClass}--theme-${buttonTheme} ${baseClass}--only-icon`;
      expect(
        getClasses(
          baseClass,
          buttonType,
          size,
          position,
          undefined,
          buttonTheme
        )
      ).toBe(expected);
    });
  });
});
