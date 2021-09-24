import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconSearch: FunctionalComponent<IconSVGProps> = ({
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
        d="M10.7109 6.60546C10.7109 8.87284 8.87284 10.7109 6.60546 10.7109C4.33808 10.7109 2.5 8.87284 2.5 6.60546C2.5 4.33808 4.33808 2.5 6.60546 2.5C8.87284 2.5 10.7109 4.33808 10.7109 6.60546ZM10.0031 11.0642C9.06045 11.7836 7.88285 12.2109 6.60546 12.2109C3.50965 12.2109 1 9.70127 1 6.60546C1 3.50965 3.50965 1 6.60546 1C9.70127 1 12.2109 3.50965 12.2109 6.60546C12.2109 7.88307 11.7835 9.06085 11.0638 10.0036L14.7796 13.7194C15.0725 14.0123 15.0725 14.4871 14.7796 14.78C14.4867 15.0729 14.0118 15.0729 13.7189 14.78L10.0031 11.0642Z"
        {...iconAttrs}
      />
    </svg>
  );
};
