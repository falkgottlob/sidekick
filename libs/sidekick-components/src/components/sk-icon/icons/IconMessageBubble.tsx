import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconMessageBubble: FunctionalComponent<IconSVGProps> = ({
  baseClass,
  size,
  color
}) => {
  const iconAttrs = getIconAttrs(baseClass, color, "stroke");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.7875 8.17364L15.7875 8.17599C15.7902 9.22579 15.545 10.2614 15.0717 11.1984L15.07 11.2018C14.5077 12.3269 13.6433 13.2731 12.5736 13.9346C11.504 14.5961 10.2712 14.9468 9.01355 14.9473L9.01155 14.9473C7.96175 14.95 6.92615 14.7047 5.9891 14.2314C5.77491 14.1232 5.52638 14.1051 5.29873 14.1809L1.86053 15.327L3.00659 11.8888C3.08248 11.6612 3.06431 11.4126 2.95612 11.1984C2.48281 10.2614 2.23754 9.22579 2.24028 8.17599L2.24028 8.17399C2.24076 6.9163 2.5914 5.68357 3.25291 4.6139C3.91442 3.54422 4.86068 2.67984 5.98569 2.11758L5.98569 2.11759L5.9891 2.11586C6.92615 1.64256 7.96175 1.39729 9.01155 1.40003H9.0139H9.4397C11.0913 1.49703 12.6502 2.1968 13.8205 3.36706C14.9907 4.53732 15.6905 6.09624 15.7875 7.74783L15.7875 8.17364Z"
        stroke="none"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        {...iconAttrs}
      />
    </svg>
  );
};
