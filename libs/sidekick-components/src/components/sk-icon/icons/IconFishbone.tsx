import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconFishbone: FunctionalComponent<IconSVGProps> = ({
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
        d="M1 8C1 7.58579 1.33579 7.25 1.75 7.25H8.25C8.66421 7.25 9 7.58579 9 8C9 8.41421 8.66421 8.75 8.25 8.75H1.75C1.33579 8.75 1 8.41421 1 8Z"
        {...iconAttrs}
      />
      <path
        d="M7.55556 8.44444C7.24873 8.13762 7.24873 7.64015 7.55556 7.33333L13.3333 1.55555C13.6402 1.24873 14.1376 1.24873 14.4444 1.55555C14.7513 1.86238 14.7513 2.35984 14.4444 2.66666L8.66667 8.44444C8.35984 8.75127 7.86238 8.75127 7.55556 8.44444Z"
        {...iconAttrs}
      />
      <path
        d="M7.55553 7.55556C7.86235 7.24873 8.35981 7.24873 8.66664 7.55556L14.4444 13.3333C14.7512 13.6402 14.7512 14.1376 14.4444 14.4444C14.1376 14.7513 13.6401 14.7513 13.3333 14.4444L7.55553 8.66667C7.2487 8.35984 7.2487 7.86238 7.55553 7.55556Z"
        {...iconAttrs}
      />
    </svg>
  );
};
