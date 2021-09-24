import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconCloud: FunctionalComponent<IconSVGProps> = ({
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
        d="M11.549 7.79525L11.2755 7.07396C10.7732 5.74892 9.49431 4.8125 8.00313 4.8125C6.51117 4.8125 5.2328 5.74809 4.7307 7.0724L4.45667 7.79517L3.70903 7.99146C3.01268 8.17428 2.5 8.80975 2.5 9.5625C2.5 10.4611 3.22735 11.1875 4.12344 11.1875H11.8766C12.7726 11.1875 13.5 10.4611 13.5 9.5625C13.5 8.81103 12.9883 8.1757 12.2948 7.99238L11.549 7.79525ZM8.00313 3.3125C10.1391 3.3125 11.9625 4.65469 12.6781 6.54219C14.0141 6.89531 15 8.11406 15 9.5625C15 11.2891 13.6016 12.6875 11.8766 12.6875H4.12344C2.39844 12.6875 1 11.2891 1 9.5625C1 8.11094 1.98906 6.89219 3.32812 6.54063C4.04375 4.65313 5.86719 3.3125 8.00313 3.3125Z"
        {...iconAttrs}
      />
    </svg>
  );
};
