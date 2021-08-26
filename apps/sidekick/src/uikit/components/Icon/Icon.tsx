import React from "react";
import { Color, IconProps, IconSVGProps } from "@uikit/types";
import { getIcon } from "./helpers";

const BASE_CLASS = "sk-uikit-icon";
const DEFAULT_COLOR: Color = "neutral-600";

export const Icon: React.FC<IconProps> = ({
  icon,
  size = 16,
  fill = DEFAULT_COLOR
}) => {
  try {
    const IconComponent: React.FC<IconSVGProps> = getIcon(icon);
    return <IconComponent baseClass={BASE_CLASS} size={size} fill={fill} />;
  } catch (e) {
    if (e instanceof Error) {
      // eslint-disable-next-line no-console
      console.error(e.message);
    }
    // eslint-disable-next-line react/jsx-no-useless-fragment
    return <></>;
  }
};
