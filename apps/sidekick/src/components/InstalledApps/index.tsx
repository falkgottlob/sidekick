import React, { useState } from "react";

import { AppCard, Uninstall } from "@app/components";
import { useStore } from "@app/StoreContext";
import { SkLoader } from "@commure/sidekick-components-react";
import { AppRemovalType, OpenChannelApps } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

export const InstalledApps: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const [appToUninstall, setAppToUninstall] = useState<
    OpenChannelApps | undefined
  >(undefined);

  const routeToInstalledApp = (
    pathToInstalledApp: string,
    app: OpenChannelApps,
    position?: DOMRect
  ) => {
    history.push({
      pathname: "sidekick-app",
      state: {
        path: pathToInstalledApp,
        appInfo: {
          app
        },
        position
      }
    });
  };
  const onSelect = async (app: OpenChannelApps, position?: DOMRect) => {
    const savedInstalled = store?.installLocations || {};
    const pathToInstalledApp = savedInstalled[app.appId].location;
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
    routeToInstalledApp(pathToInstalledApp, app, position);
  };

  const uninstallApp = (installedApp: OpenChannelApps) => {
    setAppToUninstall(installedApp);
  };

  const onFinish = () => {
    setAppToUninstall(undefined);
  };

  const GetInstalledAppView = () => {
    const apps: { appName: string; card: JSX.Element }[] = (
      store?.installedApps ?? []
    ).map((installedApp: OpenChannelApps) => ({
      appName: installedApp.name,
      card: (
        <AppCard
          key={installedApp.appId}
          id={installedApp.appId}
          displayAbout
          category={installedApp.customData?.categories?.[0] || ""}
          name={installedApp.name}
          icon={
            installedApp.customData?.icon
              ? `https:${installedApp.customData?.icon}`
              : "default"
          }
          onSelect={position => onSelect(installedApp, position)}
          // TODO - WHEN EVERYTHING IS LIKE THIS
          onRemove={() => uninstallApp(installedApp)}
          removalType={AppRemovalType.UNINSTALL}
        />
      )
    }));

    if (store?.newAppLoading) {
      apps.push({
        appName: store.newAppLoading,
        card: (
          <div key="installing-app" className="loading-app">
            <SkLoader size={30} />
            <p className="loading-app__text">
              Installing {store?.newAppLoading}
            </p>
          </div>
        )
      });
    }

    const sortedApps = apps.sort(({ appName: a }, { appName: b }) =>
      a.localeCompare(b)
    );

    return (
      <div className="sk-home__apps">{sortedApps.map(({ card }) => card)}</div>
    );
  };

  return appToUninstall ? (
    <Uninstall
      appToUninstall={appToUninstall}
      onCancel={onFinish}
      onUninstall={onFinish}
    />
  ) : (
    <GetInstalledAppView />
  );
};
