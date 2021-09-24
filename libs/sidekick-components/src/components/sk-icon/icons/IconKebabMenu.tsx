import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconKebabMenu: FunctionalComponent<IconSVGProps> = ({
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
      <g clip-path="url(#clip0)">
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M9.5 14.5C9.5 13.6716 8.82843 13 8 13C7.17157 13 6.5 13.6716 6.5 14.5C6.5 15.3284 7.17157 16 8 16C8.82843 16 9.5 15.3284 9.5 14.5ZM8 6.5C8.82843 6.5 9.5 7.17157 9.5 8C9.5 8.82843 8.82843 9.5 8 9.5C7.17157 9.5 6.5 8.82843 6.5 8C6.5 7.17157 7.17157 6.5 8 6.5ZM8 -6.55671e-08C8.82843 -1.01779e-07 9.5 0.671573 9.5 1.5C9.5 2.32843 8.82843 3 8 3C7.17157 3 6.5 2.32843 6.5 1.5C6.5 0.671573 7.17157 -2.93554e-08 8 -6.55671e-08Z"
          {...iconAttrs}
        />
      </g>
      <defs>
        <clipPath id="clip0">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};
