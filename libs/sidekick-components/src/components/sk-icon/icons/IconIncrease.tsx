import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconIncrease: FunctionalComponent<IconSVGProps> = ({
  baseClass,
  size,
  color
}) => {
  const iconAttrs = getIconAttrs(baseClass, color, "fill");
  return (
    <svg width={size} height={size} viewBox="0 0 16 16">
      <path
        d="M 8.56,4.62 C 8.57,4.29 8.30,4.01 7.96,4.01 7.63,4.01 7.36,4.29 7.36,4.62 7.36,4.62 7.42,9.17 7.42,9.17 7.43,9.47 7.67,9.70 7.96,9.70 8.26,9.70 8.50,9.47 8.50,9.17 8.50,9.17 8.56,4.62 8.56,4.62 Z M 7.96,11.91 C 8.39,11.91 8.73,11.56 8.73,11.14 8.73,10.71 8.39,10.37 7.96,10.37 7.54,10.37 7.19,10.71 7.19,11.14 7.19,11.56 7.54,11.91 7.96,11.91 Z M 13.40,8.00 C 13.40,10.98 10.98,13.40 8.00,13.40 5.02,13.40 2.60,10.98 2.60,8.00 2.60,5.02 5.02,2.60 8.00,2.60 10.98,2.60 13.40,5.02 13.40,8.00 Z"
        {...iconAttrs}
      />
    </svg>
  );
};
