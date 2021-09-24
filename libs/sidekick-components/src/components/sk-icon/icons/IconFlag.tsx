import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconFlag: FunctionalComponent<IconSVGProps> = ({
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
        d="M3.65 2C3.29101 2 3 2.29101 3 2.65V2.84998V8.65V13.35C3 13.709 3.29101 14 3.65 14C4.00899 14 4.3 13.709 4.3 13.35V9.3H12.65C12.8897 9.3 13.11 9.16806 13.2231 8.95671C13.3362 8.74536 13.3238 8.4889 13.1908 8.28944L11.4312 5.65L13.1908 3.01056C13.3238 2.8111 13.3362 2.55464 13.2231 2.34329C13.11 2.13194 12.8897 2 12.65 2H3.65ZM4.3 8H11.4355L10.1092 6.01056C9.96361 5.79222 9.96361 5.50778 10.1092 5.28944L11.4355 3.3H4.3V8Z"
        {...iconAttrs}
      />
    </svg>
  );
};
