import { useStore } from "@/renderer/storeContext";
import { Icon } from "@uikit/components";
import React, { HtmlHTMLAttributes } from "react";
import { useHistory } from "react-router-dom";
import { UserDisplay } from "..";

const BASE_CLASS = "sk-logout-card";
const LOG_OUT_TEXT = "Log Out";

export const LogOutCard: React.FC<HtmlHTMLAttributes<HTMLDivElement>> = ({
  className
}): React.ReactElement => {
  const history = useHistory();
  const store = useStore();
  const userInfo = store?.userInfo;

  return (
    <>
      {userInfo && (
        <div className={`${BASE_CLASS} ${className ?? ""}`}>
          <UserDisplay />
          <hr className={`${BASE_CLASS}__separator`} />
          <button
            className={`${BASE_CLASS}__logout`}
            onClick={() => {
              window.electron.logout();
              history.push("/");
            }}
          >
            <Icon icon="LOG_OUT" fill="neutral-white" />
            <span className={`${BASE_CLASS}__logout-text`}>{LOG_OUT_TEXT}</span>
          </button>
        </div>
      )}
    </>
  );
};
