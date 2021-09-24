import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconTable: FunctionalComponent<IconSVGProps> = ({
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
        d="M12.5 5.5V3.5H3.5V5.5H12.5ZM14 5.5V7V9V10.5V13C14 13.5523 13.5523 14 13 14H3C2.44772 14 2 13.5523 2 13V10.5V9V7V5.5V3C2 2.44772 2.44771 2 3 2H13C13.5523 2 14 2.44772 14 3V5.5ZM3.5 10.5V12.5H12.5V10.5H3.5ZM12.5 9V7H8.75V9H12.5ZM7.25 9H3.5V7H7.25V9Z"
        {...iconAttrs}
      />
    </svg>
  );
};
