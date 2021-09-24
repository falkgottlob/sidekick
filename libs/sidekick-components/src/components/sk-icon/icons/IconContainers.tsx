import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconContainers: FunctionalComponent<IconSVGProps> = ({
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
        d="M1 2C1 1.44772 1.44772 1 2 1H9C9.55228 1 10 1.44772 10 2V8C10 8.55228 9.55228 9 9 9H2C1.44772 9 1 8.55228 1 8V2Z"
        fill="white"
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M2.5 2.5V7.5H8.5V2.5H2.5ZM2 1C1.44772 1 1 1.44772 1 2V8C1 8.55228 1.44772 9 2 9H9C9.55229 9 10 8.55228 10 8V2C10 1.44772 9.55229 1 9 1H2Z"
        {...iconAttrs}
      />
      <path
        d="M3.5 5C3.5 4.44772 3.94772 4 4.5 4H11.5C12.0523 4 12.5 4.44772 12.5 5V11C12.5 11.5523 12.0523 12 11.5 12H4.5C3.94772 12 3.5 11.5523 3.5 11V5Z"
        fill="white"
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M5 5.5V10.5H11V5.5H5ZM4.5 4C3.94772 4 3.5 4.44772 3.5 5V11C3.5 11.5523 3.94772 12 4.5 12H11.5C12.0523 12 12.5 11.5523 12.5 11V5C12.5 4.44772 12.0523 4 11.5 4H4.5Z"
        {...iconAttrs}
      />
      <path
        d="M6 8C6 7.44772 6.44772 7 7 7H14C14.5523 7 15 7.44772 15 8V14C15 14.5523 14.5523 15 14 15H7C6.44772 15 6 14.5523 6 14V8Z"
        fill="white"
      />
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M7.5 8.5V13.5H13.5V8.5H7.5ZM7 7C6.44772 7 6 7.44772 6 8V14C6 14.5523 6.44772 15 7 15H14C14.5523 15 15 14.5523 15 14V8C15 7.44772 14.5523 7 14 7H7Z"
        {...iconAttrs}
      />
    </svg>
  );
};
