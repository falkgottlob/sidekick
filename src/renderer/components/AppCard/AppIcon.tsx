import React from "react";
import { SvgProps } from "@/renderer/types";

const AppIcon: React.FC<SvgProps> = ({ className }) => {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="36" height="36" rx="8" fill="#D4DCFC" />
      <rect
        x="0.5"
        y="0.5"
        width="35"
        height="35"
        rx="7.5"
        stroke="#092795"
        strokeOpacity="0.1"
      />
      <path
        d="M10 12.9394L18 9L26 12.9394V22.3939L18 26.3333L10 22.3939V12.9394Z"
        fill="#ECF0FE"
      />
    </svg>
  );
};

export default AppIcon;
