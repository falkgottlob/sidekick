import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconCode: FunctionalComponent<IconSVGProps> = ({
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
      <mask id="path-1-inside-1" fill="white">
        <rect width="14" height="14" rx="1" transform="matrix(-1 0 0 1 14 0)" />
      </mask>
      <rect
        width="14"
        height="14"
        rx="1"
        transform="matrix(-1 0 0 1 15 1)"
        stroke="#3D464C"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        mask="url(#path-1-inside-1)"
      />
      <path
        d="M5 8L4.46967 7.46967C4.17678 7.76256 4.17678 8.23744 4.46967 8.53033L5 8ZM6.46967 5.46967L4.46967 7.46967L5.53033 8.53033L7.53033 6.53033L6.46967 5.46967ZM4.46967 8.53033L6.46967 10.5303L7.53033 9.46967L5.53033 7.46967L4.46967 8.53033Z"
        fill="#3D464C"
        {...iconAttrs}
      />
      <path
        d="M11 8L11.5303 7.46967C11.8232 7.76256 11.8232 8.23744 11.5303 8.53033L11 8ZM9.53033 5.46967L11.5303 7.46967L10.4697 8.53033L8.46967 6.53033L9.53033 5.46967ZM11.5303 8.53033L9.53033 10.5303L8.46967 9.46967L10.4697 7.46967L11.5303 8.53033Z"
        fill="#3D464C"
        {...iconAttrs}
      />
    </svg>
  );
};
