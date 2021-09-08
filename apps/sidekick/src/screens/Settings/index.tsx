import React from "react";
import { HelpAndSupport, LogOutCard } from "@app/components";
import { Button, Icon } from "@uikit/components";
import {
  PRIVACY_POLICY_URL,
  SIDEKICK_VERSION,
  TERMS_AND_CONDITIONS_URL
} from "@app/static";
import { useStore } from "@app/storeContext";
import { useHistory } from "react-router";

const SETTINGS_TEXT = "Settings";
const QUIT_TEXT = "Quit Sidekick";
const BASE_CLASS = "sk-settings";
const TERMS_AND_CONDITION_TEXT = "Terms and Conditions";
const PRIVACY_POLICY_TEXT = "Privacy Policy";
const LOG_IN_TEXT = "Log in";

export const Settings: React.FC = () => {
  const store = useStore();
  const history = useHistory();

  const openWindow = (url: string) => {
    window.electron.openDocumentLink(url);
  };

  const signInOption = () => {
    return store?.isAuthenticated ? (
      <LogOutCard className={`${BASE_CLASS}__logout-card`} />
    ) : (
      <button
        className={`${BASE_CLASS}__login-button`}
        onClick={() => {
          history.replace("/");
        }}
      >
        <Icon icon="LOGIN" fill="neutral-white" />
        <span className={`${BASE_CLASS}__login-text`}>{LOG_IN_TEXT}</span>
      </button>
    );
  };

  return (
    <div className={BASE_CLASS}>
      <h1>{SETTINGS_TEXT}</h1>
      {signInOption()}
      <HelpAndSupport />
      <Button
        theme="dark"
        text={QUIT_TEXT}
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
          Sidekick version: {SIDEKICK_VERSION}
        </div>
      </div>
    </div>
  );
};
