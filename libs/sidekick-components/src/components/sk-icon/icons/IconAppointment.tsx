import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconAppointment: FunctionalComponent<IconSVGProps> = ({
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
        d="M5.5 2.25H10.5V1.75C10.5 1.33579 10.8358 1 11.25 1C11.6642 1 12 1.33579 12 1.75V2.25H12.5C13.7426 2.25 14.75 3.25736 14.75 4.5V11.5C14.75 12.7426 13.7426 13.75 12.5 13.75H3.5C2.25736 13.75 1.25 12.7426 1.25 11.5V4.5C1.25 3.25736 2.25736 2.25 3.5 2.25H4V1.75C4 1.33579 4.33579 1 4.75 1C5.16421 1 5.5 1.33579 5.5 1.75V2.25ZM13.25 4.5C13.25 4.08579 12.9142 3.75 12.5 3.75H3.5C3.08579 3.75 2.75 4.08579 2.75 4.5V11.5C2.75 11.9142 3.08579 12.25 3.5 12.25H12.5C12.9142 12.25 13.25 11.9142 13.25 11.5V4.5ZM10.7683 6.8683C11.0615 6.57179 11.0787 6.07227 10.8068 5.7526C10.5348 5.43293 10.0766 5.41415 9.78341 5.71066L6.94828 8.63373L6.21659 7.86016C5.92337 7.56365 5.46519 7.58243 5.19322 7.9021C4.92125 8.22178 4.93848 8.72129 5.2317 9.0178L6.45583 10.2893C6.73359 10.5702 7.16297 10.5702 7.44072 10.2893L10.7683 6.8683Z"
        {...iconAttrs}
      />
    </svg>
  );
};
