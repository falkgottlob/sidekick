import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconClinicalList: FunctionalComponent<IconSVGProps> = ({
  baseClass,
  size,
  color
}) => {
  const iconAttrs = getIconAttrs(baseClass, color, "fill");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="M2.74998 3.85001C2.25292 3.85001 1.84998 4.25295 1.84998 4.75001C1.84998 5.24706 2.25292 5.65001 2.74998 5.65001H4.11921C4.61627 5.65001 5.01921 5.24706 5.01921 4.75001C5.01921 4.25295 4.61627 3.85001 4.11921 3.85001H2.74998ZM1.84998 10.227C1.84998 9.72993 2.25292 9.32699 2.74998 9.32699H4.11921C4.61627 9.32699 5.01921 9.72993 5.01921 10.227C5.01921 10.724 4.61627 11.127 4.11921 11.127H2.74998C2.25292 11.127 1.84998 10.724 1.84998 10.227ZM1.84998 15.704C1.84998 15.2069 2.25292 14.804 2.74998 14.804H4.11921C4.61627 14.804 5.01921 15.2069 5.01921 15.704C5.01921 16.201 4.61627 16.604 4.11921 16.604H2.74998C2.25292 16.604 1.84998 16.201 1.84998 15.704Z"
        {...iconAttrs}
      />
      <circle
        cx="12.5"
        cy="6.5"
        r="2.5"
        stroke-width="1.8"
        {...iconAttrs}
      />
      <path
        xmlns="http://www.w3.org/2000/svg"
        d="M8.61091 13.1716C8.10019 13.543 7.69506 13.984 7.41866 14.4693C6.97997 15.2395 7.71858 16 8.60498 16L16.395 16C17.2814 16 18.02 15.2395 17.5813 14.4693C17.3049 13.984 16.8998 13.543 16.3891 13.1716C15.8784 12.8001 15.272 12.5055 14.6048 12.3045C13.9375 12.1035 13.2223 12 12.5 12C11.7777 12 11.0625 12.1035 10.3952 12.3045C9.72795 12.5055 9.12163 12.8001 8.61091 13.1716Z"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        {...iconAttrs}
      />
    </svg>
  );
};
