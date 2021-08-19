import { useStore } from "@/renderer/storeContext";
import { Icon } from "@uikit/components";
import React from "react";
import { useHistory } from "react-router-dom";
import { UserDisplay } from "..";
import { BlueCard } from "../BlueCard";

const BASE_CLASS = "sk-logout-card";
const LOG_OUT_TEXT = "Log Out";

export const LogOutCard: React.FC = (): React.ReactElement => {
  const history = useHistory();
  const store = useStore();
  const userInfo = store?.userInfo;

  return (
    <>
      {userInfo && (
        <BlueCard className={BASE_CLASS}>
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
        </BlueCard>
      )}
    </>
  );
};
