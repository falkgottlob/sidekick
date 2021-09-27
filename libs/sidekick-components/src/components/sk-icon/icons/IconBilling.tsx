import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconBilling: FunctionalComponent<IconSVGProps> = ({
  baseClass,
  size,
  color
}) => {
  const iconAttrs = getIconAttrs(baseClass, color, "fill");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M8 1.75C8.41421 1.75 8.75 2.08579 8.75 2.5V3.25H11C11.4142 3.25 11.75 3.58579 11.75 4C11.75 4.41421 11.4142 4.75 11 4.75H8H5.5C4.80964 4.75 4.25 5.30964 4.25 6C4.25 6.69036 4.80964 7.25 5.5 7.25H6.5C6.91421 7.25 7.25 7.58579 7.25 8C7.25 8.41421 6.91421 8.75 6.5 8.75H5.5C3.98122 8.75 2.75 7.51878 2.75 6C2.75 4.48122 3.98122 3.25 5.5 3.25H7.25V2.5C7.25 2.08579 7.58579 1.75 8 1.75ZM10.5 12.75C12.0188 12.75 13.25 11.5188 13.25 10C13.25 8.48122 12.0188 7.25 10.5 7.25H9.5C9.08579 7.25 8.75 7.58579 8.75 8C8.75 8.41421 9.08579 8.75 9.5 8.75H10.5C11.1904 8.75 11.75 9.30964 11.75 10C11.75 10.6904 11.1904 11.25 10.5 11.25H8.00081C8.00054 11.25 8.00027 11.25 8 11.25C7.99973 11.25 7.99946 11.25 7.99918 11.25L5 11.25C4.58579 11.25 4.25 11.5858 4.25 12C4.25 12.4142 4.58579 12.75 5 12.75H7.25V13.5C7.25 13.9142 7.58579 14.25 8 14.25C8.41421 14.25 8.75 13.9142 8.75 13.5V12.75H10.5Z"
        {...iconAttrs}
      />
    </svg>
  );
};
