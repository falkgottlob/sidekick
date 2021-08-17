import React from "react";

export interface Props {
  modifier?: "tiny" | "small" | "medium" | "large";
}

const BASE_CLASS = "uikit-loader";

export const Loader: React.FC<Props> = ({ modifier = "medium" }) => {
  return <div className={`${BASE_CLASS} ${BASE_CLASS}--${modifier}`} />;
};
