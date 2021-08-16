import React from "react";
import { IconSVGProps } from "@uikit/types";

const IconDetail: React.FC<IconSVGProps> = ({ baseClass, size, fill }) => {
  const FILL_CLASS = `${baseClass}--fill-${fill}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.5 7.5V9.00058H3.5V7.5H12.5ZM12.5 6V4.5H3.5V6H12.5ZM14 6.5V10.0006V12.5V12.5006C14 13.0529 13.5523 13.5006 13 13.5006H3C2.44772 13.5006 2 13.0529 2 12.5006V12.5V10.0006V6.5V4C2 3.44772 2.44771 3 3 3H13C13.5523 3 14 3.44772 14 4V6.5ZM3.5 10.5006H12.5V12H3.5V10.5006Z"
        className={FILL_CLASS}
      />
    </svg>
  );
};

export default IconDetail;
