import React, { useEffect, useState } from "react";

import { AppCard, ErrorAlert } from "@app/components";
import { readSidekickInfo } from "@app/screens/helpers";
import { useStore } from "@app/StoreContext";
import { SkButton } from "@commure/sidekick-components-react";
import {
  AppStatus,
  EventType,
  EventScreen,
  SidekickLocalApp
} from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

const MISSING_SIDEKICK_FILE_ERROR =
  "Please check that the sidekick.json file exists in the project.";

export const LocalApps: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const [localApps, setLocalApps] = useState<SidekickLocalApp[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [cachedPaths, setCachedPaths] = useState<string[]>();

  const routeToLaunchApp = (paths: string[], position?: DOMRect) => {
    history.push({ pathname: "app-launch", state: { paths, position } });
    window.electron.trackEvent(EventType.OPEN_TEST_APPS, EventScreen.TEST_APPS);
  };

  const uploadLocalApp = async (paths?: string[]) => {
    if (paths == null) {
      paths = cachedPaths;
    }
    // This indicates that the user had decided to cancel the dialog
    if (paths === undefined) return;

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

      window.electron?.sendLocalAppToStore(currentStore);

      routeToLaunchApp(paths);
    } catch (e) {
      setErrorMessage(MISSING_SIDEKICK_FILE_ERROR);
    }
  };

  const handleUploadLocalApp = async () => {
    try {
      const paths = await window.electron?.folderSelector();
      setCachedPaths(paths);
      uploadLocalApp(paths);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteLocalApp = (id: string) => {
    const localAppsFiltered = localApps?.filter(app => app.id !== id);

    window.electron?.sendLocalAppToStore(localAppsFiltered);

    setLocalApps(localAppsFiltered);
  };

  useEffect(() => {
    const storeLocalApp = store?.localApps;
    if (storeLocalApp !== undefined) {
      setLocalApps(storeLocalApp);
    }
  }, [store]);

  const handleCancel = () => setErrorMessage("");

  const handleTryAgain = () => {
    uploadLocalApp();
  };

  return (
    <div className="sk-home__section">
      {errorMessage && (
        <ErrorAlert
          errorMessage={errorMessage}
          handleCancel={handleCancel}
          handleTryAgain={handleTryAgain}
          isOffline={store?.isOffline}
        />
      )}
      <div className="sk-home__header">
        <h4 className="sk-home__title">Local Apps</h4>
        <SkButton
          onClick={handleUploadLocalApp}
          ariaLabel="local-apps-upload-icon"
          isIconOnly
          isOnPrimary
          icon="PLUS"
        />
      </div>

      <div className="sk-home__apps">
        {localApps.map(localApp => (
          <AppCard
            id={localApp.id}
            key={localApp.id}
            name={localApp.name}
            description={`Created on ${localApp.description}`}
            onSelect={position => routeToLaunchApp(localApp.path, position)}
            onRemovalActionClicked={() => handleDeleteLocalApp(localApp.id)}
            status={AppStatus.DRAFT}
            version={localApp.version}
          />
        ))}
      </div>

      <SkButton
        ariaLabel="local-apps-upload-button"
        fit="loose"
        onClick={handleUploadLocalApp}
        isOnPrimary
      >
        Choose an app to test
      </SkButton>
    </div>
  );
};
