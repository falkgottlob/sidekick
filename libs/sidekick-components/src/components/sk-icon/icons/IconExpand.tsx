import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconExpand: FunctionalComponent<IconSVGProps> = ({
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
        d="M1.25 10.5L1.25 14C1.25 14.4142 1.58579 14.75 2 14.75L5.5 14.75C5.91421 14.75 6.25 14.4142 6.25 14C6.25 13.5858 5.91421 13.25 5.5 13.25L3.81066 13.25L6.78033 10.2803C7.07322 9.98744 7.07322 9.51256 6.78033 9.21967C6.48744 8.92678 6.01256 8.92678 5.71967 9.21967L2.75 12.1893L2.75 10.5C2.75 10.0858 2.41421 9.75 2 9.75C1.58579 9.75 1.25 10.0858 1.25 10.5Z"
        {...iconAttrs}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M12.1893 2.75L10.5 2.75C10.0858 2.75 9.75 2.41421 9.75 2C9.75 1.58579 10.0858 1.25 10.5 1.25L14 1.25C14.4142 1.25 14.75 1.58579 14.75 2L14.75 5.5C14.75 5.91421 14.4142 6.25 14 6.25C13.5858 6.25 13.25 5.91421 13.25 5.5L13.25 3.81066L10.2803 6.78033C9.98744 7.07322 9.51256 7.07322 9.21967 6.78033C8.92678 6.48744 8.92678 6.01256 9.21967 5.71967L12.1893 2.75Z"
        {...iconAttrs}
      />
    </svg>
  );
};
