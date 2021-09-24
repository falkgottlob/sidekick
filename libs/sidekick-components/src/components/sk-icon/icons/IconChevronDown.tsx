import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconChevronDown: FunctionalComponent<IconSVGProps> = ({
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
        d="M3.48379 5.49607C3.21035 5.22225 2.76658 5.22235 2.49327 5.49629C2.22069 5.76951 2.22078 6.21183 2.49346 6.48494L7.29235 11.2913C7.683 11.6825 8.317 11.6825 8.70765 11.2913L13.5065 6.48494C13.7792 6.21183 13.7793 5.76951 13.5067 5.49629C13.2334 5.22235 12.7896 5.22225 12.5162 5.49607L8 10.0186L3.48379 5.49607Z"
        {...iconAttrs}
      />
    </svg>
  );
};
