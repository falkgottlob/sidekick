import React from "react";
import { IconSVGProps } from "@uikit/types";

const IconCheck: React.FC<IconSVGProps> = ({ baseClass, size, fill }) => {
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
        d="M13.8068 3.2526C14.0787 3.57227 14.0615 4.07179 13.7683 4.3683L6.44072 11.7893C6.16297 12.0702 5.73359 12.0702 5.45583 11.7893L2.2317 8.5178C1.93848 8.22129 1.92125 7.72178 2.19322 7.4021C2.46519 7.08243 2.92337 7.06365 3.21659 7.36016L5.94828 10.1337L12.7834 3.21066C13.0766 2.91415 13.5348 2.93293 13.8068 3.2526Z"
        className={FILL_CLASS}
      />
    </svg>
  );
};

export default IconCheck;
