import React from "react";
import { IconProps } from "@uikit/types";

const IconList: React.FC<IconProps> = ({
  baseClass,
  size,
  fill
}): JSX.Element => {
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
        d="M12.5 12V4.5H6.5V12H12.5ZM5.5 13.5H3C2.44772 13.5 2 13.0523 2 12.5V4C2 3.44772 2.44771 3 3 3H5.5H13C13.5523 3 14 3.44772 14 4V12.5C14 13.0523 13.5523 13.5 13 13.5H5.5ZM5 12V4.5H3.5V12H5Z"
        className={FILL_CLASS}
      />
    </svg>
  );
};

export default IconList;
