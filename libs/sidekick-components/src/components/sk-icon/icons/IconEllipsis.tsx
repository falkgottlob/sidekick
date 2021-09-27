import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconEllipsis: FunctionalComponent<IconSVGProps> = ({
  baseClass,
  size,
  color
}) => {
  const iconAttrs = getIconAttrs(baseClass, color, "fill");
  return (
    <svg width={size} height={size} viewBox="0 0 16 16">
      <path
        d="M 14.00,8.00 C 14.00,8.55 13.55,9.00 13.00,9.00 12.45,9.00 12.00,8.55 12.00,8.00 12.00,7.45 12.45,7.00 13.00,7.00 13.55,7.00 14.00,7.45 14.00,8.00 Z M 9.00,8.00 C 9.00,8.55 8.55,9.00 8.00,9.00 7.45,9.00 7.00,8.55 7.00,8.00 7.00,7.45 7.45,7.00 8.00,7.00 8.55,7.00 9.00,7.45 9.00,8.00 Z M 4.00,8.00 C 4.00,8.55 3.55,9.00 3.00,9.00 2.45,9.00 2.00,8.55 2.00,8.00 2.00,7.45 2.45,7.00 3.00,7.00 3.55,7.00 4.00,7.45 4.00,8.00 Z"
        {...iconAttrs}
      />
    </svg>
  );
};
