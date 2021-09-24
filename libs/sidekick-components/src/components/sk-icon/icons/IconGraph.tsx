import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconGraph: FunctionalComponent<IconSVGProps> = ({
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
        d="M2 9.31545V2H14V3.63372C13.9393 3.66885 13.8813 3.71095 13.8273 3.76007L8.8772 8.26015L6.52363 6.84801L2 9.31545ZM2 11.5936V14H14V6.30599L9.12274 10.7399L6.47631 9.152L2 11.5936ZM0 1C0 0.447715 0.447715 0 1 0H15C15.5523 0 16 0.447715 16 1V15C16 15.5523 15.5523 16 15 16H1C0.447715 16 0 15.5523 0 15V1Z"
        {...iconAttrs}
      />
    </svg>
  );
};
