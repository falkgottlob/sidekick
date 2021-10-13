import React from "react";

import { AppCard } from "@app/components";
import { useStore } from "@app/StoreContext";
import { SkLoader } from "@commure/sidekick-components-react";
import { AppRemovalType, OpenChannelApps } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

export const InstalledApps: React.FC = () => {
  const store = useStore();
  const history = useHistory();

  const routeToInstalledApp = (
    pathToInstalledApp: string,
    app: OpenChannelApps
  ) => {
    history.push({
      pathname: "sidekick-app",
      state: {
        path: pathToInstalledApp,
        appInfo: {
          id: app.appId,
          name: app.name,
          icon: app.customData?.icon
            ? `https:${app.customData?.icon}`
            : undefined,
          category: app.customData?.categories?.join(", ") || "",
          aboutApp: displayAboutInfo,
          uninstall: uninstallApp
        }
      }
    });
  };
  const onSelect = async (app: OpenChannelApps) => {
    const savedInstalled = store?.installLocations || {};
    const pathToInstalledApp = savedInstalled[app.appId];
    if (!pathToInstalledApp) {
      const currentPlatform = await window.electron.getPlatform();
      // TODO: PLAT2-9100 create an alert that does not have the electron logo
      alert(
        `There was an issue launching this app. Please try to refresh this page by pressing ${
          currentPlatform === "darwin" ? "Cmd+R" : "Ctrl+R"
        }`
      );
      return;
    }
    routeToInstalledApp(pathToInstalledApp, app);
  };

  const uninstallApp = (installedApp: OpenChannelApps) => {
    history.push({ pathname: "uninstall", state: { installedApp } });
  };

  const displayAboutInfo = () => {
    // TODO: define "about" section and display on click (no tickets yet)
  };
  console.log("rendering isntqlled apps", store?.installedApps);
  return (
    <div className="sk-home__apps">
      {store?.installedApps &&
        store.installedApps.map((installedApp: OpenChannelApps) => (
          <AppCard
            key={installedApp.appId}
            id={installedApp.appId}
            onAbout={displayAboutInfo}
            category={installedApp.customData?.categories?.join(", ") || ""}
            name={installedApp.name}
            icon={
              installedApp.customData?.icon
                ? `https:${installedApp.customData?.icon}`
                : undefined
            }
            onSelect={() => onSelect(installedApp)}
            onRemove={() => uninstallApp(installedApp)}
            removalType={AppRemovalType.UNINSTALL}
          />
        ))}
      {store?.newAppLoading && (
        <div className="loading-app">
          <SkLoader size={30} />
          <p className="loading-app__text">Installing {store?.newAppLoading}</p>
        </div>
      )}
    </div>
  );
};
