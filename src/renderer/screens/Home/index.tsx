import React, { useEffect } from "react";
import { useHistory } from "react-router-dom";

import { Icon } from "@uikit/components/Icon";
import { useStore } from "../../storeContext";

const handleOpenAppStore = () => window.electron.openAppStore();

export const Home: React.FC = () => {
  const history = useHistory();
  const store = useStore();

  useEffect(() => {
    if (!store?.isAuthenticated) {
      history?.replace("/");
    }
  }, [store]);

  const handleUploadLocalApp = async () => {
    const paths = await window.electron?.ipcRendererInvoke("folderSelector");
    if (paths && !paths.length) return;
    history.push({ pathname: "app-launch", state: { paths } });
  };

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
