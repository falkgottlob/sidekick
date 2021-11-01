import React, { ReactNode, useRef, useState } from "react";

import { TopArrow } from "./TopArrow";

const BASE_CLASS = "sk-tooltip";

interface ToolTipProps {
  children: ReactNode;
  message: string;
}

export const ToolTip: React.FC<ToolTipProps> = ({ children, message }) => {
  const node = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={BASE_CLASS}
      ref={node}
      onMouseOver={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      {isHovered && (
        <div className={`${BASE_CLASS}__popover`}>
          <TopArrow />
          <div className={`${BASE_CLASS}__popover__bottom`}>{message}</div>
        </div>
      )}
    </div>
  );
};
