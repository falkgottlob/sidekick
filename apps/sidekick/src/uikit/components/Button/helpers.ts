import {
  ButtonSize,
  ButtonType,
  ButtonIconPosition,
  ButtonTheme
} from "@uikit/types";

export function getClasses(
  baseClass: string,
  buttonType: ButtonType,
  size: ButtonSize,
  position: ButtonIconPosition,
  text: string | undefined,
  theme: ButtonTheme
): string {
  let classes = `${baseClass} ${baseClass}--size-${size} ${baseClass}--type-${buttonType} ${baseClass}--position-${position} ${baseClass}--theme-${theme}`;
  if (!text) {
    classes += ` ${baseClass}--only-icon`;
  }
  return classes;
}
