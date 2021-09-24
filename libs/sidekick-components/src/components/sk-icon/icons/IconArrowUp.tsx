import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconArrowUp: FunctionalComponent<IconSVGProps> = ({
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
        d="M8.53041 3.4697C8.39469 3.33396 8.20718 3.25 8.00006 3.25C7.79294 3.25 7.60543 3.33396 7.4697 3.4697L7.46967 3.46967L4.46967 6.46967C4.17678 6.76256 4.17678 7.23743 4.46967 7.53033C4.76256 7.82322 5.23744 7.82322 5.53033 7.53033L7.25006 5.8106V12C7.25006 12.4142 7.58584 12.75 8.00006 12.75C8.41427 12.75 8.75006 12.4142 8.75006 12V5.8106L10.4698 7.53033C10.7627 7.82322 11.2376 7.82322 11.5304 7.53033C11.8233 7.23743 11.8233 6.76256 11.5304 6.46967L8.53044 3.46967L8.53041 3.4697Z"
        {...iconAttrs}
      />
    </svg>
  );
};
