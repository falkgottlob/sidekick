import React, { useLayoutEffect, useState, useMemo } from "react";

import {
  SettingsBlurb,
  LogOutCard,
  TermsModal,
  DeveloperProgram
} from "@app/components";
import { useOfflineAction } from "@app/screens/helpers";
import {
  DEVELOPER_AGREEMENT_TEXT,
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
import { UserRole } from "@commure/sidekick-utils";
import { useHistory } from "react-router";

const BASE_CLASS = "sk-settings";
const LOG_IN_TEXT = "Log In";

interface SettingsProps {
  onLoginClick: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onLoginClick }) => {
  const store = useStore();
  const history = useHistory();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>();
  const [logOutAttempt, setLogOutAttempt] = useState<boolean>(false);
  const [developerModal, setDeveloperModal] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(UserRole.CLINICIAN);
  const [acceptedDevTos, setAcceptedDevTos] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [updateTerms, setUpdateTerms] = useState(false);

  const changeUserRole = async (userRole: UserRole) => {
    setIsLoading(true);
    await window.electron?.updateOpenChannelUserData({
      sidekickRole: userRole
    });
    setIsLoading(false);
    setUserRole(userRole);
    history.replace("/");
  };

  const [offlineProps, canRunOnline] = useOfflineAction(() => {
    if (userRole === UserRole.CLINICIAN) {
      acceptedDevTos
        ? changeUserRole(UserRole.DEVELOPER)
        : setDeveloperModal(true);
    }
    if (userRole === UserRole.DEVELOPER) {
      changeUserRole(UserRole.CLINICIAN);
    }
  });

  useMemo(() => {
    setUserRole(
      store?.openChannelUserInfo?.customData?.sidekickRole || UserRole.CLINICIAN
    );
    // TODO: PLAT2-7752 store data on a per device basis
    setAcceptedDevTos(
      store?.openChannelUserInfo?.customData?.acceptedDeveloperTos || false
    );
    setUpdateTerms(store?.userTermsStatus?.shouldUpdate || false);
  }, [store]);

  useLayoutEffect(() => {
    setIsAuthenticated(store?.authenticatedWithGoogle);
    if (!store?.authenticatedWithGoogle && logOutAttempt) {
      history?.replace("/");
    }
  }, [store, history, logOutAttempt]);

  const openWindow = (url: string) => {
    if (!canRunOnline()) {
      return;
    }
    window.electron.openDocumentLink(url);
  };

  const signInOption = () => {
    return isAuthenticated && !updateTerms ? (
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
        onClick={onLoginClick}
      />
    );
  };

  const handleMailTo = () => {
    window.location.href = `mailto:${SUPPORT_EMAIL_TEXT}`;
  };

  const onCloseDeveloperModal = () => {
    setDeveloperModal(false);
    history.replace("/");
  };

  const changeToDeveloperRole = async () => {
    if (!canRunOnline()) {
      return;
    }
    try {
      await window.electron?.updateOpenChannelUserData({
        sidekickRole: UserRole.DEVELOPER,
        // TODO: PLAT2-7752 store data on a per device basis
        acceptedDeveloperTos: true
      });
      onCloseDeveloperModal();
    } catch (e) {
      console.error(e);
    }
  };

  if (developerModal) {
    return (
      <TermsModal
        acceptAction={changeToDeveloperRole}
        acceptButtonText={DEVELOPER_AGREEMENT_TEXT}
        closeModal={onCloseDeveloperModal}
        modalContents={DeveloperProgram}
      />
    );
  }

  const isAllowed = (role: UserRole) => {
    return isAuthenticated && !updateTerms && userRole === role;
  };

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
        {isAllowed(UserRole.CLINICIAN) && (
          <SettingsBlurb
            {...offlineProps}
            icon="TABLE"
            header={"Are you a developer?"}
            subText={"Build your first Sidekick App"}
            isLoading={isLoading}
          />
        )}
        {isAllowed(UserRole.DEVELOPER) && (
          <SettingsBlurb
            {...offlineProps}
            icon="TABLE"
            header={"Are you a clinician?"}
            subText={"Explore the Clinician Experience"}
            isLoading={isLoading}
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
