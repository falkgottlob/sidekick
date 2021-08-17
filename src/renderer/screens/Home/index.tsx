import React, { useEffect, useState } from "react";
import { useStore } from "@/renderer/storeContext";
import { Icon } from "@uikit/components/Icon";
import { useHistory } from "react-router-dom";
import { AppCard } from "@/renderer/components";

interface SidekickLocalApp {
  id: string;
  name: string;
  description: string;
}

const handleOpenAppStore = () => window.electron.openAppStore();

export const Home: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const [localApps, setLocalApps] = useState<SidekickLocalApp>();

  const handleUploadLocalApp = async () => {
    const paths = await window.electron?.ipcRendererInvoke("folderSelector");
    if (paths && !paths.length) return;
    history.push({ pathname: "app-launch", state: { paths } });
    window.electron.sendLocalAppToStore({
      id: "1",
      name: "glory",
      description: "glory"
    });
  };

  useEffect(() => {
    if (!store?.isAuthenticated) {
      history?.replace("/");
    }

    const storeLocalApp = store?.localApps;
    if (storeLocalApp) {
      setLocalApps(storeLocalApp);
    }
  }, [store]);

  return (
    <div className="sidekick-home-screen">
      <div>
        <div className="sidekick-home-title-section">
          <h4>Sidekick Apps</h4>
          <button onClick={handleOpenAppStore}>
            <Icon icon="PLUS" fill="neutral-white" />
          </button>
        </div>

        <button
          className="sidekick-home-section-button"
          onClick={handleOpenAppStore}
        >
          Explore Sidekick Apps
        </button>

        <div className="sidekick-home-title-section">
          <h4>Local Apps</h4>
          <button onClick={handleUploadLocalApp}>
            <Icon icon="PLUS" fill="neutral-white" />
          </button>
        </div>
        <div>
          {localApps && (
            <AppCard
              key={localApps.id}
              id={localApps.id}
              name={localApps.name}
              description={localApps.description}
            />
          )}
        </div>
        <button
          className="sidekick-home-section-button"
          onClick={handleUploadLocalApp}
        >
          Choose an app to test
        </button>
      </div>
    </div>
  );
};
