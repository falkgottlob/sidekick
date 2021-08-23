import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";

import { Icon } from "@uikit/components/Icon";
import { AppCard } from "@/renderer/components";
import { SidekickLocalApp, AppStatus } from "@/renderer/types";
import { useStore } from "@/renderer/storeContext";
import { readSidekickInfo } from "../../screens/helpers";

export const LocalApps: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const [localApps, setLocalApps] = useState<SidekickLocalApp[]>([]);

  const routeToLaunchApp = (paths: string[]) =>
    history.push({ pathname: "app-launch", state: { paths } });

  const handleUploadLocalApp = async () => {
    const paths = await window.electron?.ipcRendererInvoke("folderSelector");
    if (paths && !paths.length) return;

    try {
      const sidekickDetails = await readSidekickInfo(paths[0]);

      if (sidekickDetails === undefined) return;

      const detailsToStore = {
        id: paths.join("-"),
        name: sidekickDetails.name,
        description: sidekickDetails.createdOn || "",
        version: sidekickDetails.version,
        path: paths
      };

      const currentStore = localApps !== undefined ? localApps.slice() : [];

      currentStore.push(detailsToStore);

      window.electron?.ipcRendererInvoke("sendLocalAppToStore", currentStore);

      routeToLaunchApp(paths);
    } catch (e) {
      // TODO get design feedback on what error should look like
      console.error(e);
    }
  };

  const handleDeleteLocalApp = (id: string) => {
    const localAppsFiltered = localApps?.filter(app => app.id !== id);

    window.electron?.ipcRendererInvoke(
      "sendLocalAppToStore",
      localAppsFiltered
    );

    setLocalApps(localAppsFiltered);
  };

  useEffect(() => {
    const storeLocalApp = store?.localApps;
    if (storeLocalApp !== undefined) {
      setLocalApps(storeLocalApp);
    }
  }, [store]);

  return (
    <div>
      <div className="sidekick-home-title-section">
        <h4>Local Apps</h4>
        <button onClick={handleUploadLocalApp}>
          <Icon icon="PLUS" fill="neutral-white" />
        </button>
      </div>

      <div className="sidekick-local-apps-section">
        {localApps.map(localApp => (
          <AppCard
            key={localApp.id}
            id={localApp.id}
            name={localApp.name}
            description={`Created on ${localApp.description}`}
            onSelect={() => routeToLaunchApp(localApp.path)}
            onDelete={() => handleDeleteLocalApp(localApp.id)}
            status={AppStatus.DRAFT}
            version={localApp.version}
          />
        ))}
      </div>

      <button
        className="sidekick-home-section-button"
        onClick={handleUploadLocalApp}
      >
        Choose an app to test
      </button>
    </div>
  );
};
