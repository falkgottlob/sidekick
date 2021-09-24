import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconLogOut: FunctionalComponent<IconSVGProps> = ({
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
        d="M14.75 8C14.75 8.21 14.6637 8.39985 14.5246 8.53599L11.5303 11.5303C11.2374 11.8232 10.7625 11.8232 10.4696 11.5303C10.1767 11.2374 10.1767 10.7626 10.4696 10.4697L12.1893 8.75L6 8.75C5.58579 8.75 5.25 8.41421 5.25 8C5.25 7.58579 5.58579 7.25 6 7.25L12.1893 7.25L10.4696 5.53033C10.1767 5.23744 10.1767 4.76257 10.4696 4.46967C10.7625 4.17678 11.2374 4.17678 11.5303 4.46967L14.5246 7.46401C14.6637 7.60016 14.75 7.79 14.75 8ZM8 2.75C8.41421 2.75 8.75 2.41421 8.75 2C8.75 1.58579 8.41421 1.25 8 1.25L3 1.25C2.0335 1.25 1.25 2.0335 1.25 3L1.25 13C1.25 13.9665 2.0335 14.75 3 14.75L8 14.75C8.41421 14.75 8.75 14.4142 8.75 14C8.75 13.5858 8.41421 13.25 8 13.25L3 13.25C2.86193 13.25 2.75 13.1381 2.75 13L2.75 3C2.75 2.86193 2.86193 2.75 3 2.75L8 2.75Z"
        {...iconAttrs}
      />
    </svg>
  );
};
