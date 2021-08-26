import { TagProps } from "@uikit/types";

export function getClasses({
  baseClass,
  textColor,
  backgroundColor,
  iconPosition,
  text
}: TagProps & { baseClass: string }): string {
  // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
  let classes = `${baseClass} ${baseClass}--color-${textColor} ${baseClass}--background-${backgroundColor} ${baseClass}--position-${iconPosition}`;
  if (!text) {
    classes += ` ${baseClass}--only-icon`;
  }
  return classes;
}
