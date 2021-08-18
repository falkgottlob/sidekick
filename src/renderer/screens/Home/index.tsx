import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { Icon } from "@uikit/components/Icon";
import { AppCard } from "@/renderer/components";
import { SidekickLocalApp } from "@/renderer/types";
import { useStore } from "@/renderer/storeContext";

const handleOpenAppStore = () => window.electron.openAppStore();

const handleClearStore = async () => {
  await window.electron.clearStore().catch(e => console.error(e));
};

export const Home: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const [localApps, setLocalApps] = useState<SidekickLocalApp>();

  const readSidekickInfo = async (path: string) => {
    const folderInfo = await window.electron?.ipcRendererInvoke(
      "readDirectoryStat",
      path
    );
    const folderBirthtime = [new Date(folderInfo.birthtime)].map(date =>
      new Intl.DateTimeFormat("en-US").format(date)
    );
    try {
      const file = await window.electron?.ipcRendererInvoke(
        "readFile",
        "sidekick.json",
        path
      );
      const details = { ...JSON.parse(file), createdOn: folderBirthtime };

      const detailsToSend = {
        id: details.version,
        name: details.name,
        description: details.createdOn[0],
        path: [path]
      };

      window.electron.sendLocalAppToStore(detailsToSend);
    } catch (e) {
      return false;
    }
    return true;
  };

  const handleUploadLocalApp = async () => {
    const paths = await window.electron?.ipcRendererInvoke("folderSelector");
    if (paths && !paths.length) return;

    readSidekickInfo(paths[0])
      .then(() => history.push({ pathname: "app-launch", state: { paths } }))
      .catch(e => console.error(e));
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

        <button onClick={handleClearStore}>Clear Store</button>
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
              onClick={() =>
                history.push({
                  pathname: "app-launch",
                  state: { paths: localApps.path }
                })
              }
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
