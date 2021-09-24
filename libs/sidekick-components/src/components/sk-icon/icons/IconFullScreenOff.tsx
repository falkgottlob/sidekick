import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconFullScreenOff: FunctionalComponent<IconSVGProps> = ({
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
        d="M1.75 6L5.25 6C5.66421 6 6 5.66421 6 5.25V1.75C6 1.33579 5.66421 1 5.25 1C4.83579 1 4.5 1.33579 4.5 1.75L4.5 4.5H1.75C1.33579 4.5 1 4.83579 1 5.25C1 5.66421 1.33579 6 1.75 6ZM10 1.75V5.25C10 5.66421 10.3358 6 10.75 6L14.25 6C14.6642 6 15 5.66421 15 5.25C15 4.83579 14.6642 4.5 14.25 4.5L11.5 4.5V1.75C11.5 1.33579 11.1642 1 10.75 1C10.3358 1 10 1.33579 10 1.75ZM6 10.75V14.25C6 14.6642 5.66421 15 5.25 15C4.83579 15 4.5 14.6642 4.5 14.25V11.5H1.75C1.33579 11.5 1 11.1642 1 10.75C1 10.3358 1.33579 10 1.75 10H5.25C5.66421 10 6 10.3358 6 10.75ZM14.25 10H10.75C10.3358 10 10 10.3358 10 10.75V14.25C10 14.6642 10.3358 15 10.75 15C11.1642 15 11.5 14.6642 11.5 14.25V11.5H14.25C14.6642 11.5 15 11.1642 15 10.75C15 10.3358 14.6642 10 14.25 10Z"
        {...iconAttrs}
      />
    </svg>
  );
};
