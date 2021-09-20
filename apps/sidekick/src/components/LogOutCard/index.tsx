import React, { HtmlHTMLAttributes } from "react";

import { UserDisplay } from "@app/components";
import { SkIcon } from "@commure/sidekick-components-react";

const BASE_CLASS = "sk-logout-card";
const LOG_OUT_TEXT = "Log Out";

type LogOutCardProps = {
  onLogOutClick: () => void;
};

export const LogOutCard: React.FC<
  HtmlHTMLAttributes<HTMLDivElement> & LogOutCardProps
> = ({ className, onLogOutClick }): React.ReactElement => {
  return (
    <div className={`${BASE_CLASS} ${className ?? ""}`}>
      <UserDisplay />
      <hr className={`${BASE_CLASS}__separator`} />
      <button className={`${BASE_CLASS}__logout`} onClick={onLogOutClick}>
        <SkIcon icon="LOG_OUT" color="neutral-white" />
        <span className={`${BASE_CLASS}__logout-text`}>{LOG_OUT_TEXT}</span>
      </button>
    </div>
  );
};
