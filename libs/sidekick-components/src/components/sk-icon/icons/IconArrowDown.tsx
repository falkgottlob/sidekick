import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconArrowDown: FunctionalComponent<IconSVGProps> = ({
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
        d="M7.4697 12.5303C7.60543 12.666 7.79294 12.75 8.00006 12.75C8.20718 12.75 8.39469 12.666 8.53041 12.5303L8.53044 12.5303L11.5304 9.53033C11.8233 9.23744 11.8233 8.76257 11.5304 8.46967C11.2376 8.17678 10.7627 8.17678 10.4698 8.46967L8.75006 10.1894L8.75006 4C8.75006 3.58579 8.41427 3.25 8.00006 3.25C7.58584 3.25 7.25006 3.58579 7.25006 4L7.25006 10.1894L5.53033 8.46967C5.23744 8.17678 4.76256 8.17678 4.46967 8.46967C4.17678 8.76257 4.17678 9.23744 4.46967 9.53033L7.46967 12.5303L7.4697 12.5303Z"
        {...iconAttrs}
      />
    </svg>
  );
};
