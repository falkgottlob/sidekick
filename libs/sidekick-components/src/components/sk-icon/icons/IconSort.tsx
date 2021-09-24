import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconSort: FunctionalComponent<IconSVGProps> = ({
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
        d="M10.5162 6.50349C10.7896 6.77752 11.2335 6.77752 11.5069 6.5035C11.7794 6.23037 11.7794 5.78821 11.5069 5.51508L8.70793 2.70957C8.31722 2.31795 7.68278 2.31795 7.29207 2.70957L4.49306 5.51508C4.22057 5.78821 4.22057 6.23037 4.49306 6.50349C4.76645 6.77752 5.21038 6.77752 5.48377 6.50349L8 3.98142L10.5162 6.50349Z"
        {...iconAttrs}
      />
      <path
        d="M5.48377 9.4965C5.21038 9.22248 4.76645 9.22248 4.49306 9.4965C4.22057 9.76963 4.22057 10.2118 4.49306 10.4849L7.29207 13.2904C7.68278 13.682 8.31722 13.682 8.70793 13.2904L11.5069 10.4849C11.7794 10.2118 11.7794 9.76963 11.5069 9.4965C11.2335 9.22248 10.7896 9.22248 10.5162 9.4965L8 12.0186L5.48377 9.4965Z"
        {...iconAttrs}
      />
    </svg>
  );
};
