import React, { useEffect } from "react";

import { InstalledApps, LocalApps } from "@app/components";
import { useStore } from "@app/StoreContext";
import { SkButton, SkIcon } from "@commure/sidekick-components-react";
// TODO: PLAT2-8608 Open Channel Bug
// import { OpenChannelUserObject } from "@commure/sidekick-utils";
import { UserRole } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

const handleOpenAppStore = () => window.electron.openAppStore();

export const Home: React.FC = () => {
  // TODO: PLAT2-8608 Open Channel Bug
  // const [userInfo, setUserInfo] = useState<OpenChannelUserObject>({});
  const store = useStore();
  const history = useHistory();

  useEffect(() => {
    if (!store?.isAuthenticated) {
      history?.replace("/");
    }
    // TODO: PLAT2-8608 Open Channel Bug
    // if (store?.openChannelUserInfo) {
    //   setUserInfo(store.openChannelUserInfo as OpenChannelUserObject);
    // }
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
        <InstalledApps />
        <SkButton fit="loose" onClick={handleOpenAppStore} isOnPrimary>
          Explore Sidekick Apps
        </SkButton>
      </div>
      {store?.userRole === UserRole.DEVELOPER && <LocalApps />}
    </div>
  );
};
