import { FunctionalComponent } from "@stencil/core";

import { IconName, IconSVGProps } from "../../types/icon.types";
import { availableIcons } from "./constants";

export function getIcon(iconName: IconName): FunctionalComponent<IconSVGProps> {
  return availableIcons[iconName];
}
