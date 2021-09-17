import React, { useLayoutEffect, useState } from "react";
import { SettingsBlurb, LogOutCard, DeveloperProgram } from "@app/components";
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
import { useHistory } from "react-router";

const BASE_CLASS = "sk-settings";
const LOG_IN_TEXT = "Log In";

export const Settings: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>();
  const [logOutAttempt, setLogOutAttempt] = useState<boolean>(false);
  const [developerModal, setDeveloperModal] = useState(false);

  useLayoutEffect(() => {
    setIsAuthenticated(store?.isAuthenticated);
    if (!store?.isAuthenticated && logOutAttempt) {
      history?.replace("/");
    }
  }, [store, history]);

  const openWindow = (url: string) => {
    window.electron.openDocumentLink(url);
  };

  const signInOption = () => {
    return isAuthenticated ? (
      <LogOutCard
        className={`${BASE_CLASS}__logout-card`}
        onLogOutClick={() => {
          window.electron.logout();
          setLogOutAttempt(true);
        }}
      />
    ) : (
      <SettingsBlurb
        icon="LOG_IN"
        header={LOG_IN_TEXT}
        onClick={() => {
          history.replace("/");
        }}
      />
    );
  };
  const onMailTo = () => {
    window.location.href = `mailto:${SUPPORT_EMAIL_TEXT}`;
  };

  const onRoleSwitch = () => {
    // TODO Waiting for open channel bug to be fixed
    setDeveloperModal(true);
  };

  if (developerModal) {
    return <DeveloperProgram closeModal={() => setDeveloperModal(false)} />;
  }

  return (
    <div className={BASE_CLASS}>
      <h1>Settings</h1>
      {signInOption()}
      <SettingsBlurb
        icon="INFO"
        header={HELP_AND_SUPPORT_TEXT}
        subText={SUPPORT_EMAIL_TEXT}
        onClick={onMailTo}
      />
      {isAuthenticated && (
        <SettingsBlurb
          icon="TABLE"
          header={"Are you a developer?"}
          subText={"Join our developer program"}
          onClick={onRoleSwitch}
        />
      )}
      <Button
        theme="dark"
        text="Quit Sidekick"
        buttonType="secondary"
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
