import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconChevronLeft: FunctionalComponent<IconSVGProps> = ({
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
        d="M10.5039 3.48379C10.7778 3.21035 10.7777 2.76658 10.5037 2.49327C10.2305 2.22069 9.78817 2.22078 9.51506 2.49346L4.70875 7.29235C4.31749 7.683 4.3175 8.317 4.70875 8.70765L9.51506 13.5065C9.78817 13.7792 10.2305 13.7793 10.5037 13.5067C10.7777 13.2334 10.7778 12.7896 10.5039 12.5162L5.98142 8L10.5039 3.48379Z"
        {...iconAttrs}
      />
    </svg>
  );
};
