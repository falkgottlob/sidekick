import React, { useEffect, useState } from "react";

import {
  InstalledApps,
  LocalApps,
  TermsModal,
  NewTermsAndConditions
} from "@app/components";
import { EmptyState } from "@app/components/EmptyState";
import { AGREE_TO_TERMS } from "@app/static";
import { useStore } from "@app/StoreContext";
import { SkButton, SkLoader } from "@commure/sidekick-components-react";
import {
  OpenChannelUserObject,
  UserRole,
  StoreKey,
  EventType,
  EventScreen
} from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

export const Home: React.FC = () => {
  const [userInfo, setUserInfo] = useState<OpenChannelUserObject>({});
  const [loading, setLoading] = useState(true);
  const [updateTerms, setUpdateTerms] = useState(false);
  const store = useStore();
  const history = useHistory();

  const handleOpenAppStore = () => {
    if (store?.isOffline) {
      window.electron.updateElectronStoreValue(
        StoreKey.EXEC_OFFLINE_ACTION,
        true
      );
    } else {
      window.electron.openAppStore();
    }
  };

  useEffect(() => {
    if (!store?.authenticatedWithGoogle) {
      history?.replace("/");
    }
    if (store?.userTermsStatus?.shouldUpdate) {
      setUpdateTerms(true);
      setLoading(false);
    }
    if (store?.authenticatedWithOpenChannel && store?.openChannelUserInfo) {
      setLoading(false);
      setUserInfo(store.openChannelUserInfo as OpenChannelUserObject);
    }
  }, [history, store]);

  if (loading) {
    return (
      <div className="sk-home--loading" data-testid="loader">
        <SkLoader />
      </div>
    );
  }
  const onCloseTerms = () => {
    setLoading(true);
    window.electron.logout();
    setUpdateTerms(false);
  };

  const acceptNewTerms = async () => {
    try {
      const currentTermsSha: string = store?.userTermsStatus?.sha || "";
      // update openChannel with most recent sha
      window.electron.updateOpenChannelUserData({
        legalAgreementSha: currentTermsSha
      });
      // update store to remove prompt to update terms
      window.electron.updateElectronStoreValue(StoreKey.TERMS_STATUS, {
        shouldUpdate: false,
        sha: currentTermsSha
      });
      setUpdateTerms(false);
      window.electron.trackEvent(EventType.ACCEPTED_TERMS, EventScreen.MAIN, {
        legalTermsSha: currentTermsSha
      });
    } catch (e) {
      console.error(e);
    }
  };

  if (updateTerms) {
    return (
      <TermsModal
        acceptAction={acceptNewTerms}
        acceptButtonText={AGREE_TO_TERMS}
        closeModal={onCloseTerms}
        modalContents={NewTermsAndConditions}
      />
    );
  }

  const isClinician =
    store?.openChannelUserInfo?.customData?.sidekickRole === UserRole.CLINICIAN;
  const isValidEmptyState =
    isClinician && store?.installedApps?.length === 0 && !store?.newAppLoading;
  const isValidAppsHeader =
    !isClinician ||
    (store?.installedApps && store.installedApps.length > 0) ||
    store?.newAppLoading;

  return (
    <div className={`sk-home${isValidEmptyState ? " sk-home__empty" : ""}`}>
      <div className="sk-home__section">
        {isValidAppsHeader && (
          <div className="sk-home__header">
            <h4 className="sk-home__title">Sidekick Apps</h4>
            <SkButton
              onClick={handleOpenAppStore}
              isIconOnly
              isOnPrimary
              icon="PLUS"
            />
          </div>
        )}
        {isValidEmptyState && <EmptyState />}
        <InstalledApps />
        <SkButton fit="loose" onClick={handleOpenAppStore} isOnPrimary>
          Explore Sidekick Apps
        </SkButton>
      </div>
      {userInfo.customData?.sidekickRole === UserRole.DEVELOPER && (
        <LocalApps />
      )}
    </div>
  );
};
