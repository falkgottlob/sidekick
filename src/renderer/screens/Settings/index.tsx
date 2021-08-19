import React from "react";
import { HelpAndSupport, UserDisplay } from "@/renderer/components";
import { Button, Icon } from "@uikit/components";
import { useHistory } from "react-router-dom";
import { useStore } from "@/renderer/storeContext";

const SETTINGS_TEXT = "Settings";
const QUIT_TEXT = "Quit Sidekick";
const LOG_OUT_TEXT = "Log Out";
const BASE_CLASS = "sk-settings";

export const Settings: React.FC = () => {
  const history = useHistory();
  const store = useStore();
  const userInfo = store?.userInfo;

  return (
    <div className={BASE_CLASS}>
      <h1>{SETTINGS_TEXT}</h1>
      {userInfo && (
        <div className={`${BASE_CLASS}__user-card`}>
          <UserDisplay />
          <hr className={`${BASE_CLASS}__user-card-separator`} />
          <button
            className={`${BASE_CLASS}__user-card-logout`}
            onClick={() => {
              window.electron.logout();
              history.push("/");
            }}
          >
            <Icon icon="LOG_OUT" fill="neutral-white" />
            <span className={`${BASE_CLASS}__user-card-logout-text`}>
              {LOG_OUT_TEXT}
            </span>
          </button>
        </div>
      )}
      <HelpAndSupport />
      <Button
        theme="dark"
        text={QUIT_TEXT}
        buttonType="primary"
        onClick={() => {
          window.electron.quitApp();
        }}
      />
    </div>
  );
};
