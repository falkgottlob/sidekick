import React from "react";

export interface Props {
  modifier?: "tiny" | "small" | "medium" | "large";
  color?: "primary" | "white";
}

const BASE_CLASS = "uikit-loader";

export const Loader: React.FC<Props> = ({
  modifier = "medium",
  color = "primary"
}) => {
  return (
    <div
      className={`${BASE_CLASS} ${BASE_CLASS}--${modifier} ${BASE_CLASS}--${color}`}
    />
  );
};
