import React from "react";
import { IconSVGProps } from "@uikit/types";

const IconMinus: React.FC<IconSVGProps> = ({ baseClass, size, fill }) => {
  const FILL_CLASS = `${baseClass}--fill-${fill}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="2"
        y="7.25"
        width="12"
        height="1.5"
        rx="0.75"
        className={FILL_CLASS}
      />
    </svg>
  );
};

export default IconMinus;
