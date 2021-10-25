import React, { useEffect, useState } from "react";

import { InstalledApps, LocalApps } from "@app/components";
import { EmptyState } from "@app/components/EmptyState";
import { useStore } from "@app/StoreContext";
import { SkButton } from "@commure/sidekick-components-react";
import { OpenChannelUserObject, UserRole } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

const handleOpenAppStore = () => window.electron.openAppStore();

export const Home: React.FC = () => {
  const [userInfo, setUserInfo] = useState<OpenChannelUserObject>({});
  const store = useStore();
  const history = useHistory();

  useEffect(() => {
    if (!store?.authenticatedWithGoogle) {
      history?.replace("/");
    }
    if (store?.openChannelUserInfo) {
      setUserInfo(store.openChannelUserInfo as OpenChannelUserObject);
    }
  }, [history, store]);

  const isClinician =
    store?.openChannelUserInfo?.customData?.sidekickRole === UserRole.CLINICIAN;
  const isValidEmptyState =
    isClinician && store?.installedApps?.length === 0 && !store?.newAppLoading;
  const isValidAppsHeader =
    !isClinician ||
    (store && store?.installedApps?.length > 0) ||
    store?.newAppLoading;

  return (
    <div className={`sk-home ${isValidEmptyState && "sk-home__empty"}`}>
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
