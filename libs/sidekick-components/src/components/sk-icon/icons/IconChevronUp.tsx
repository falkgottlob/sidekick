import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconChevronUp: FunctionalComponent<IconSVGProps> = ({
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
        d="M12.5162 10.5039C12.7896 10.7778 13.2334 10.7777 13.5067 10.5037C13.7793 10.2305 13.7792 9.78817 13.5065 9.51506L8.70765 4.70875C8.31701 4.31749 7.683 4.31749 7.29235 4.70875L2.49346 9.51506C2.22078 9.78817 2.22069 10.2305 2.49327 10.5037C2.76658 10.7777 3.21035 10.7778 3.48379 10.5039L8 5.98142L12.5162 10.5039Z"
        {...iconAttrs}
      />
    </svg>
  );
};
