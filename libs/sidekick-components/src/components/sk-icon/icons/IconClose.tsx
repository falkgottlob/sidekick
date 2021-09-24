import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconClose: FunctionalComponent<IconSVGProps> = ({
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
        d="M1.55553 1.55556C1.86235 1.24873 2.35981 1.24873 2.66664 1.55556L14.4444 13.3333C14.7512 13.6402 14.7512 14.1376 14.4444 14.4444C14.1376 14.7513 13.6401 14.7513 13.3333 14.4444L1.55553 2.66667C1.2487 2.35984 1.2487 1.86238 1.55553 1.55556Z"
        {...iconAttrs}
      />
      <path
        d="M1.55556 14.4444C1.24873 14.1376 1.24873 13.6402 1.55556 13.3333L13.3333 1.55555C13.6402 1.24873 14.1376 1.24873 14.4444 1.55555C14.7513 1.86238 14.7513 2.35984 14.4444 2.66666L2.66667 14.4444C2.35984 14.7513 1.86238 14.7513 1.55556 14.4444Z"
        {...iconAttrs}
      />
    </svg>
  );
};
