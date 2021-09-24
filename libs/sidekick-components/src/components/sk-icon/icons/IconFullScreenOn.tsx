import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconFullScreenOn: FunctionalComponent<IconSVGProps> = ({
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
        d="M5.25 1H1.75C1.33579 1 1 1.33579 1 1.75V5.25C1 5.66421 1.33579 6 1.75 6C2.16421 6 2.5 5.66421 2.5 5.25L2.5 2.5L5.25 2.5C5.66421 2.5 6 2.16421 6 1.75C6 1.33579 5.66421 1 5.25 1ZM15 5.25V1.75C15 1.33579 14.6642 1 14.25 1H10.75C10.3358 1 10 1.33579 10 1.75C10 2.16421 10.3358 2.5 10.75 2.5L13.5 2.5V5.25C13.5 5.66421 13.8358 6 14.25 6C14.6642 6 15 5.66421 15 5.25ZM1 14.25V10.75C1 10.3358 1.33579 10 1.75 10C2.16421 10 2.5 10.3358 2.5 10.75L2.5 13.5H5.25C5.66421 13.5 6 13.8358 6 14.25C6 14.6642 5.66421 15 5.25 15H1.75C1.33579 15 1 14.6642 1 14.25ZM10.75 15H14.25C14.6642 15 15 14.6642 15 14.25V10.75C15 10.3358 14.6642 10 14.25 10C13.8358 10 13.5 10.3358 13.5 10.75V13.5H10.75C10.3358 13.5 10 13.8358 10 14.25C10 14.6642 10.3358 15 10.75 15Z"
        {...iconAttrs}
      />
    </svg>
  );
};
