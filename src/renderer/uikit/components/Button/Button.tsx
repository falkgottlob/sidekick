import React from "react";
import {
  IconName,
  ButtonType,
  ButtonSize,
  ButtonIconPosition,
  ButtonTheme
} from "@uikit/types";
import { Icon } from "@uikit/components";
import { getClasses } from "./helpers";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  icon?: IconName;
  buttonType?: ButtonType;
  size?: ButtonSize;
  position?: ButtonIconPosition;
  theme?: ButtonTheme;
}

const BASE_CLASS = "sk-uikit-button";

const Button: React.FC<ButtonProps> = ({
  text,
  icon,
  buttonType = "primary",
  size = "medium",
  position = "left",
  theme = "light",
  ...props
}) => {
  const classes = getClasses(
    BASE_CLASS,
    buttonType,
    size,
    position,
    text,
    theme
  );

  return (
    <button
      type="button"
      className={classes}
      {...props}
      data-testid="sk-uikit-button"
    >
      {icon && <Icon icon={icon} />}
      {text && buttonType !== "icon" && (
        <span
          className={`${BASE_CLASS}__text`}
          data-testid="sk-uikit-button-text"
        >
          {text}
        </span>
      )}
    </button>
  );
};

export default Button;
