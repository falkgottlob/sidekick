import React from "react";

import { SvgProps } from "@commure/sidekick-utils";

export const TopArrow: React.FC<SvgProps & { size?: number }> = ({
  className
}) => {
  return (
    <svg
      width="12"
      height="20"
      viewBox="0 0 12 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M-3.49691e-07 6L12 6L8.4 1.2C7.2 -0.4 4.8 -0.4 3.6 1.2L-3.49691e-07 6Z"
        fill="#3D464C"
      />
    </svg>
  );
};
