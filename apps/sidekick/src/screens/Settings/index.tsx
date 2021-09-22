import React, { useLayoutEffect, useState, useEffect } from "react";

import { SettingsBlurb, LogOutCard, DeveloperProgram } from "@app/components";
import {
  PRIVACY_POLICY_URL,
  SIDEKICK_VERSION,
  TERMS_AND_CONDITIONS_URL,
  TERMS_AND_CONDITION_TEXT,
  PRIVACY_POLICY_TEXT,
  SUPPORT_EMAIL_TEXT,
  HELP_AND_SUPPORT_TEXT
} from "@app/static";
import { useStore } from "@app/StoreContext";
import { SkButton } from "@commure/sidekick-components-react";
import { StoreKey, UserRole } from "@commure/sidekick-utils";
import { useHistory } from "react-router";

const BASE_CLASS = "sk-settings";
const LOG_IN_TEXT = "Log In";

export const Settings: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>();
  const [logOutAttempt, setLogOutAttempt] = useState<boolean>(false);
  const [developerModal, setDeveloperModal] = useState(false);
  const [role, setRole] = useState<UserRole>(UserRole.CLINICIAN);
  const [termsFirstTime, setTermsFirstTime] = useState<boolean>(false);

  useEffect(() => {
    setRole(store?.userRole || UserRole.CLINICIAN);
    setTermsFirstTime(store?.acceptTermsFirstTime || false);
  }, [store]);

  useLayoutEffect(() => {
    setIsAuthenticated(store?.isAuthenticated);
    if (!store?.isAuthenticated && logOutAttempt) {
      history?.replace("/");
    }
  }, [store, history, logOutAttempt]);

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

  const handleMailTo = () => {
    window.location.href = `mailto:${SUPPORT_EMAIL_TEXT}`;
  };

  const changeUserRole = (userRole: UserRole) => {
    window.electron?.updateReactStoreValue(StoreKey.USER_ROLE, userRole);
    setRole(userRole);
  };

  const handleClinicianRole = () => changeUserRole(UserRole.CLINICIAN);

  const handleDeveloperRole = () =>
    termsFirstTime
      ? changeUserRole(UserRole.DEVELOPER)
      : setDeveloperModal(true);

  if (developerModal) {
    return <DeveloperProgram closeModal={() => setDeveloperModal(false)} />;
  }

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__content`}>
        <h1 className={`${BASE_CLASS}__title`}>Settings</h1>
        {signInOption()}
        <SettingsBlurb
          icon="INFO"
          header={HELP_AND_SUPPORT_TEXT}
          subText={SUPPORT_EMAIL_TEXT}
          onClick={handleMailTo}
        />
        {isAuthenticated && role === UserRole.CLINICIAN && (
          <SettingsBlurb
            icon="TABLE"
            header={"Are you a developer?"}
            subText={"Build your first Sidekick App"}
            onClick={handleDeveloperRole}
          />
        )}
        {isAuthenticated && role === UserRole.DEVELOPER && (
          <SettingsBlurb
            icon="TABLE"
            header={"Are you a clinician?"}
            subText={"Explore the Clinician Experience"}
            onClick={handleClinicianRole}
          />
        )}
        <SkButton
          onClick={() => {
            window.electron.quitApp();
          }}
          fit="loose"
          variant="secondary"
          data-testid="sk-settings-quit"
          isOnPrimary
        >
          Quit Sidekick
        </SkButton>
      </div>
      <div className={`${BASE_CLASS}__footer`}>
        <SkButton
          onClick={() => {
            openWindow(TERMS_AND_CONDITIONS_URL);
          }}
          fit="loose"
          variant="secondary"
          data-testid="sk-settings-terms"
          isOnPrimary
        >
          {TERMS_AND_CONDITION_TEXT}
        </SkButton>
        <SkButton
          onClick={() => {
            openWindow(PRIVACY_POLICY_URL);
          }}
          fit="loose"
          variant="secondary"
          styles={`.sk-button`}
          data-testid="sk-settings-privacy"
          isOnPrimary
        >
          {PRIVACY_POLICY_TEXT}
        </SkButton>
        <div
          className={`${BASE_CLASS}__version`}
          data-testid="sk-settings-version"
        >
          Sidekick Version: {SIDEKICK_VERSION}
        </div>
      </div>
    </div>
  );
};
