import { FunctionalComponent } from "@stencil/core";
import { Color } from "../../types/color.types";

import { IconName, IconSVGProps } from "../../types/icon.types";
import { availableIcons } from "./constants";

export function getIcon(iconName: IconName): FunctionalComponent<IconSVGProps> {
  return availableIcons[iconName];
}

export function getIconAttrs(
  baseClass: string,
  color: Color,
  pathType: "stroke" | "fill"
): { class: string; part: string } {
  return {
    class: `${baseClass}--${pathType}-${color}`,
    part: pathType
  };
}
