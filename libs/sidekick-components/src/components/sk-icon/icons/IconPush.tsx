import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconPush: FunctionalComponent<IconSVGProps> = ({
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
        d="M6.46961 6.46966L8.18928 4.75L2 4.75C1.58579 4.75 1.25 4.41421 1.25 4C1.25 3.58578 1.58579 3.25 2 3.25L8.18928 3.25L6.46961 1.53033C6.17672 1.23744 6.17672 0.762563 6.46961 0.46967C6.76251 0.176777 7.23738 0.176777 7.53027 0.46967L10.5246 3.46399C10.6637 3.60014 10.75 3.78999 10.75 4C10.75 4.21 10.6637 4.39984 10.5246 4.53599L7.53027 7.53032C7.23738 7.82322 6.76251 7.82322 6.46961 7.53032C6.17672 7.23743 6.17672 6.76256 6.46961 6.46966ZM14.75 2C14.75 1.58578 14.4142 1.25 14 1.25C13.5858 1.25 13.25 1.58578 13.25 2V13C13.25 13.1381 13.1381 13.25 13 13.25H3C2.86193 13.25 2.75 13.1381 2.75 13V8C2.75 7.58578 2.41421 7.25 2 7.25C1.58579 7.25 1.25 7.58578 1.25 8V13C1.25 13.9665 2.0335 14.75 3 14.75H13C13.9665 14.75 14.75 13.9665 14.75 13V2Z"
        {...iconAttrs}
      />
    </svg>
  );
};
