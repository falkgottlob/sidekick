import React from "react";
import {
  IconName,
  ButtonType,
  ButtonSize,
  ButtonIconPosition,
  ButtonTheme
} from "@uikit/types";
import { SkIcon } from "@commure/sidekick-components-react";
import { getClasses } from "./helpers";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  icon?: IconName;
  buttonType?: ButtonType;
  size?: ButtonSize;
  iconPosition?: ButtonIconPosition;
  theme?: ButtonTheme;
}

const BASE_CLASS = "sk-uikit-button";

export const Button: React.FC<ButtonProps> = ({
  text,
  icon,
  buttonType = "primary",
  size = "medium",
  iconPosition = "left",
  theme = "light",
  ...props
}) => {
  const classes = getClasses(
    BASE_CLASS,
    buttonType,
    size,
    iconPosition,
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
      {icon && <SkIcon icon={icon} />}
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
