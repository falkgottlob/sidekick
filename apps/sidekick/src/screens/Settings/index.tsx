import React from "react";
import { SettingsBlurb, LogOutCard } from "@app/components";
import { Button } from "@uikit/components";
import {
  PRIVACY_POLICY_URL,
  SIDEKICK_VERSION,
  TERMS_AND_CONDITIONS_URL,
  TERMS_AND_CONDITION_TEXT,
  PRIVACY_POLICY_TEXT,
  SUPPORT_EMAIL_TEXT,
  HELP_AND_SUPPORT_TEXT
} from "@app/static";
import { useStore } from "@app/storeContext";

const BASE_CLASS = "sk-settings";

export const Settings: React.FC = () => {
  const store = useStore();

  const openWindow = (url: string) => {
    window.electron.openDocumentLink(url);
  };

  const onMailTo = () => {
    window.location.href = `mailto:${SUPPORT_EMAIL_TEXT}`;
  };

  const onRoleSwitch = () => {
    // TODO PLAT2-8228: once roles are implemented
  };

  return (
    <div className={BASE_CLASS}>
      <h1>Settings</h1>
      {store?.isAuthenticated && (
        <LogOutCard className={`${BASE_CLASS}__logout-card`} />
      )}
      <SettingsBlurb
        icon="INFO"
        header={HELP_AND_SUPPORT_TEXT}
        subText={SUPPORT_EMAIL_TEXT}
        onClick={onMailTo}
      />
      {store?.isAuthenticated && (
        <SettingsBlurb
          icon="TABLE"
          header={"Are you a developer?"}
          subText={"[Coming Soon]"}
          onClick={onRoleSwitch}
        />
      )}
      <Button
        theme="dark"
        text="Quit Sidekick"
        buttonType="primary"
        className={`${BASE_CLASS}__external-link`}
        onClick={() => {
          window.electron.quitApp();
        }}
      />
      <div className={`${BASE_CLASS}__bottom-placement`}>
        <Button
          theme="dark"
          className={`${BASE_CLASS}__external-link`}
          text={TERMS_AND_CONDITION_TEXT}
          buttonType="primary"
          onClick={() => {
            openWindow(TERMS_AND_CONDITIONS_URL);
          }}
        />
        <Button
          theme="dark"
          className={`${BASE_CLASS}__external-link`}
          text={PRIVACY_POLICY_TEXT}
          buttonType="primary"
          onClick={() => {
            openWindow(PRIVACY_POLICY_URL);
          }}
        />
        <div className={`${BASE_CLASS}__version-text`}>
          Sidekick Version: {SIDEKICK_VERSION}
        </div>
      </div>
    </div>
  );
};
