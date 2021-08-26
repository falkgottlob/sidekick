import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { Icon } from "@uikit/components/Icon";
import { AppCard } from "@app/components";
import { SidekickLocalApp } from "@sidekick/sidekick-utils";
import { useStore } from "@app/storeContext";
import { readSidekickInfo } from "../helpers";

const handleOpenAppStore = () => window.electron.openAppStore();

export const Home: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const [localApps, setLocalApps] = useState<SidekickLocalApp>();

  const routeToLaunchApp = (paths: string[]) =>
    history.push({ pathname: "app-launch", state: { paths } });

  const handleUploadLocalApp = async () => {
    const paths = await window.electron?.ipcRendererInvoke("folderSelector");
    if (paths && !paths.length) return;

    try {
      const sidekickDetails = await readSidekickInfo(paths[0]);

      if (sidekickDetails === undefined) return;

      const detailsToStore = {
        id: sidekickDetails.version,
        name: sidekickDetails.name,
        description: sidekickDetails.createdOn || "",
        path: paths
      };

      window.electron?.ipcRendererInvoke("sendLocalAppToStore", detailsToStore);

      routeToLaunchApp(paths);
    } catch (e) {
      // TODO get design feedback on what error should look like
      console.error(e);
    }
  };

  useEffect(() => {
    if (!store?.isAuthenticated) {
      history?.replace("/");
    }

    const storeLocalApp = store?.localApps;
    if (storeLocalApp) {
      setLocalApps(storeLocalApp);
    }
  }, [store, history]);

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

        {localApps && (
          <div className="sidekick-home-local-apps-section">
            <AppCard
              key={localApps.id}
              id={localApps.id}
              name={localApps.name}
              description={localApps.description}
              onSelect={() => routeToLaunchApp(localApps.path)}
            />
          </div>
        )}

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
