import React, { HtmlHTMLAttributes } from "react";

const BASE_CLASS = "sk-blue-card";

export const BlueCard: React.FC<HtmlHTMLAttributes<HTMLDivElement>> = ({
  children,
  className,
  ...props
}): React.ReactElement => {
  return (
    <div {...props} className={`${BASE_CLASS} ${className ?? ""}`}>
      {children}
    </div>
  );
};
