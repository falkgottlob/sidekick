import React, { useEffect, useState } from "react";

import { InstalledApps, LocalApps } from "@app/components";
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
    if (!store?.isAuthenticated) {
      history?.replace("/");
    }
    if (store?.openChannelUserInfo) {
      setUserInfo(store.openChannelUserInfo as OpenChannelUserObject);
    }
  }, [history, store]);

  return (
    <div className="sk-home">
      <div className="sk-home__section">
        <div className="sk-home__header">
          <h4 className="sk-home__title">Sidekick Apps</h4>
          <SkButton
            onClick={handleOpenAppStore}
            isIconOnly
            isOnPrimary
            icon="PLUS"
          />
        </div>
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
