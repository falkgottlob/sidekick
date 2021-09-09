import React, { HtmlHTMLAttributes } from "react";
import { useHistory } from "react-router-dom";
import { UserDisplay } from "@app/components";
import { SkIcon } from "@sidekick/sidekick-components-react";

const BASE_CLASS = "sk-logout-card";
const LOG_OUT_TEXT = "Log Out";

export const LogOutCard: React.FC<HtmlHTMLAttributes<HTMLDivElement>> = ({
  className
}): React.ReactElement => {
  const history = useHistory();

  return (
    <div className={`${BASE_CLASS} ${className ?? ""}`}>
      <UserDisplay />
      <hr className={`${BASE_CLASS}__separator`} />
      <button
        className={`${BASE_CLASS}__logout`}
        onClick={() => {
          window.electron.logout();
          history.replace("/");
        }}
      >
        <SkIcon icon="LOG_OUT" color="neutral-white" />
        <span className={`${BASE_CLASS}__logout-text`}>{LOG_OUT_TEXT}</span>
      </button>
    </div>
  );
};
