import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconVerticalTable: FunctionalComponent<IconSVGProps> = ({
  baseClass,
  size,
  color
}) => {
  const iconAttrs = getIconAttrs(baseClass, color, "fill");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M0 16V0H2V14H18V16H2H1H0ZM4.875 7.3125V11.375H9.5625V7.3125H4.875ZM3 7.3125V5.6875V0.8125C3 0.363769 3.41973 0 3.9375 0H9.5625H11.4375H17.0625C17.5803 0 18 0.363769 18 0.8125V5.6875V7.3125V12.1875C18 12.6362 17.5803 13 17.0625 13H11.4375H9.5625H3.9375C3.41973 13 3 12.6362 3 12.1875V7.3125ZM16.125 5.6875V1.625H11.4375V5.6875H16.125ZM11.4375 7.3125H16.125V11.375H11.4375V7.3125ZM9.5625 5.6875V1.625H4.875V5.6875H9.5625Z"
        {...iconAttrs}
      />
    </svg>
  );
};
