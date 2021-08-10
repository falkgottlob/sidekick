import React from "react";
import { Color, IconProps, IconName } from "@uikit/types";
import { getIcon } from "./helpers";

const BASE_CLASS = "sk-uikit-icon";
const DEFAULT_COLOR: Color = "neutral-600";

const Icon: React.FC<IconProps & { icon: IconName }> = ({
  icon,
  size = 16,
  fill = DEFAULT_COLOR
}) => {
  try {
    const IconComponent: React.FC<IconProps> = getIcon(icon);
    return <IconComponent baseClass={BASE_CLASS} size={size} fill={fill} />;
  } catch (e) {
    if (e instanceof Error) {
      // eslint-disable-next-line no-console
      console.error(e.message);
    }
    return <></>;
  }
};

export default Icon;
