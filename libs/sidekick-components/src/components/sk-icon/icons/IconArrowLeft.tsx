import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconArrowLeft: FunctionalComponent<IconSVGProps> = ({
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
        d="M3.47542 8.53602L6.46973 11.5303C6.76262 11.8232 7.23749 11.8232 7.53039 11.5303C7.82328 11.2374 7.82328 10.7626 7.53039 10.4697L5.81072 8.75L12 8.75C12.4142 8.75 12.75 8.41421 12.75 8C12.75 7.58578 12.4142 7.25 12 7.25L5.81072 7.25L7.53039 5.53033C7.82328 5.23744 7.82328 4.76256 7.53039 4.46967C7.23749 4.17678 6.76262 4.17678 6.46973 4.46967L3.47541 7.46399C3.33632 7.60013 3.25 7.78999 3.25 8C3.25 8.21001 3.33632 8.39987 3.47542 8.53602Z"
        {...iconAttrs}
      />
    </svg>
  );
};
