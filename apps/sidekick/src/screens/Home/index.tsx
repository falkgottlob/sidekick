import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { SkIcon } from "@commure/sidekick-components-react";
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
    <div className="sidekick-home-screen">
      <div>
        <div className="sidekick-home-title-section">
          <h4>Sidekick Apps</h4>
          <button onClick={handleOpenAppStore}>
            <SkIcon icon="PLUS" color="neutral-white" />
          </button>
        </div>

        <button
          className="sidekick-home-section-button"
          onClick={handleOpenAppStore}
        >
          Explore Sidekick Apps
        </button>
        {userInfo?.customData?.sidekickRole === UserRole.DEVELOPER && (
          <LocalApps />
        )}
      </div>
    </div>
  );
};
