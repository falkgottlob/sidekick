import { Color, IconPosition } from "../../types";

export function getClasses(
  backgroundColor: Color,
  baseClass: string,
  iconPosition: IconPosition,
  text: string,
  textColor: Color
): string {
  let classes = `${baseClass} ${baseClass}--color-${textColor} ${baseClass}--background-${backgroundColor} ${baseClass}--position-${iconPosition}`;
  if (!text) {
    classes += ` ${baseClass}--only-icon`;
  }
  return classes;
}
