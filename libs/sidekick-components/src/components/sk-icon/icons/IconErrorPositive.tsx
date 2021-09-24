import { FunctionalComponent, h } from "@stencil/core";
import { IconSVGProps } from "../../../types/icon.types";
import { getIconAttrs } from "../helpers";

export const IconErrorPositive: FunctionalComponent<IconSVGProps> = ({
  baseClass,
  size = 128,
  color
}) => {
  const iconAttrs = getIconAttrs(baseClass, color, "fill");
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none">
      <g opacity="0.2" {...iconAttrs}>
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M64 122C96.0325 122 122 96.0325 122 64C122 31.9675 96.0325 6 64 6C31.9675 6 6 31.9675 6 64C6 96.0325 31.9675 122 64 122ZM64 128C99.3462 128 128 99.3462 128 64C128 28.6538 99.3462 0 64 0C28.6538 0 0 28.6538 0 64C0 99.3462 28.6538 128 64 128Z"
        />
        <path
          d="M67.8292 41.0228C67.842 40.4065 67.3459 39.9 66.7294 39.9H60.6576C60.0412 39.9 59.5451 40.4065 59.5579 41.0228L60.1131 67.841C60.1254 68.4396 60.6142 68.9183 61.2128 68.9183H66.1742C66.7729 68.9183 67.2616 68.4396 67.274 67.841L67.8292 41.0228ZM63.6935 86.5774C66.7019 86.5774 69.1629 84.1164 69.1629 81.1081C69.1629 78.0997 66.7019 75.6387 63.6935 75.6387C60.6852 75.6387 58.2242 78.0997 58.2242 81.1081C58.2242 84.1164 60.6852 86.5774 63.6935 86.5774Z"
          stroke="#2170BB"
          stroke-width="0.2"
        />
      </g>
    </svg>
  );
};
