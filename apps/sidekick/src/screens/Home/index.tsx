import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { SkButton, SkIcon } from "@commure/sidekick-components-react";
import { OpenChannelUserObject, UserRole } from "@commure/sidekick-utils";
import { LocalApps } from "@app/components";
import { useStore } from "@app/storeContext";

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
          <SkButton onClick={handleOpenAppStore} isIconOnly isOnPrimary>
            <SkIcon icon="PLUS" color="neutral-white" />
          </SkButton>
        </div>

        <SkButton fit="loose" onClick={handleOpenAppStore} isOnPrimary>
          Explore Sidekick Apps
        </SkButton>
      </div>
      {userInfo?.customData?.sidekickRole === UserRole.DEVELOPER && (
        <LocalApps />
      )}
    </div>
  );
};
