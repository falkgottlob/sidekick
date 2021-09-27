import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconCollapse: FunctionalComponent<IconSVGProps> = ({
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
        d="M7 13.25V9.75C7 9.33579 6.66421 9 6.25 9H2.75C2.33579 9 2 9.33579 2 9.75C2 10.1642 2.33579 10.5 2.75 10.5L4.43934 10.5L1.46967 13.4697C1.17678 13.7626 1.17678 14.2374 1.46967 14.5303C1.76256 14.8232 2.23744 14.8232 2.53033 14.5303L5.5 11.5607V13.25C5.5 13.6642 5.83579 14 6.25 14C6.66421 14 7 13.6642 7 13.25Z"
        {...iconAttrs}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M11.5607 5.5L13.25 5.5C13.6642 5.5 14 5.83579 14 6.25C14 6.66421 13.6642 7 13.25 7L9.75 7C9.33579 7 9 6.66421 9 6.25V2.75C9 2.33579 9.33579 2 9.75 2C10.1642 2 10.5 2.33579 10.5 2.75L10.5 4.43934L13.4697 1.46967C13.7626 1.17678 14.2374 1.17678 14.5303 1.46967C14.8232 1.76256 14.8232 2.23744 14.5303 2.53033L11.5607 5.5Z"
        {...iconAttrs}
      />
    </svg>
  );
};
