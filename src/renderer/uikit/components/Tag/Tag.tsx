import React from "react";
import { IconName, Color, IconPosition } from "../../types";
import Icon from "../Icon";
import { getClasses } from "./helpers";

export interface TagProps {
  text: string;
  backgroundColor?: Color;
  textColor?: Color;
  icon?: IconName;
  iconPosition?: IconPosition;
}

const BASE_CLASS = "sk-uikit-tag";

const Tag: React.FC<TagProps> = ({
  backgroundColor = "primary-400",
  icon,
  iconPosition = "left",
  text,
  textColor = "neutral-white"
}): React.ReactElement => {
  const classes = getClasses(
    backgroundColor,
    BASE_CLASS,
    iconPosition,
    text,
    textColor
  );

  return (
    <div className={classes}>
      {icon && (
        <span data-testid="tag-icon" className={`${BASE_CLASS}__icon`}>
          <Icon icon={icon} fill={textColor} size={12} />
        </span>
      )}
      <span data-testid="tag-text" className={`${BASE_CLASS}__text`}>
        {text}
      </span>
    </div>
  );
};

export default Tag;
