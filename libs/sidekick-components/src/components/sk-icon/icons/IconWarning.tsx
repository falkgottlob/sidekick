import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconWarning: FunctionalComponent<IconSVGProps> = ({
  baseClass,
  size,
  color
}) => {
  const iconAttrs = getIconAttrs(baseClass, color, "fill");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M48.3292 14.1786C49.1193 12.9775 50.8807 12.9776 51.6708 14.1786L94.2512 78.9008C95.1262 80.2306 94.1723 82 92.5804 82H7.41961C5.82773 82 4.87386 80.2306 5.74877 78.9008L48.3292 14.1786Z"
        stroke="#D4DCFC"
        stroke-width="4"
        {...iconAttrs}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M50 38.5V60"
        stroke="#D4DCFC"
        stroke-width="4"
        stroke-linecap="round"
        {...iconAttrs}
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M50 69V70"
        stroke="#D4DCFC"
        stroke-width="4"
        stroke-linecap="round"
        {...iconAttrs}
      />
    </svg>
  );
};
