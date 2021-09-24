import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconChevronRight: FunctionalComponent<IconSVGProps> = ({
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
        d="M5.49607 12.5162C5.22225 12.7896 5.22235 13.2334 5.49629 13.5067C5.76951 13.7793 6.21183 13.7792 6.48494 13.5065L11.2913 8.70765C11.6825 8.317 11.6825 7.683 11.2913 7.29235L6.48494 2.49346C6.21183 2.22078 5.76951 2.22069 5.49629 2.49327C5.22235 2.76658 5.22225 3.21035 5.49607 3.48379L10.0186 8L5.49607 12.5162Z"
        {...iconAttrs}
      />
    </svg>
  );
};
