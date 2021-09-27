import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconArrowRight: FunctionalComponent<IconSVGProps> = ({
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
        d="M10.1893 8.75L8.46961 10.4697C8.17672 10.7626 8.17672 11.2374 8.46961 11.5303C8.76251 11.8232 9.23738 11.8232 9.53027 11.5303L12.5246 8.53599C12.6637 8.39984 12.75 8.21 12.75 8C12.75 7.78999 12.6637 7.60014 12.5246 7.46399L9.53027 4.46967C9.23738 4.17678 8.76251 4.17678 8.46961 4.46967C8.17672 4.76256 8.17672 5.23744 8.46961 5.53033L10.1893 7.25L4 7.25C3.58579 7.25 3.25 7.58578 3.25 8C3.25 8.41421 3.58579 8.75 4 8.75L10.1893 8.75Z"
        {...iconAttrs}
      />
    </svg>
  );
};
