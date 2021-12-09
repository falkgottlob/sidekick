import React from "react";

import { AppCard } from "@app/components";
import { useOfflineAction } from "@app/screens/helpers";
import { useStore } from "@app/StoreContext";
import { SkLoader } from "@commure/sidekick-components-react";
import { AppRemovalType, OpenChannelApps } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

export const InstalledApps: React.FC = () => {
  const store = useStore();
  const history = useHistory();

  // eslint-disable-next-line
  const [_, canRunOnline] = useOfflineAction();

  const routeToInstalledApp = (
    _pathToInstalledApp: string,
    app: OpenChannelApps,
    position?: DOMRect
  ) => {
    history.push({
      pathname: `/app/${app.appId}/${position?.y}`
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

  const showUninstall = (appId: string) => {
    if (!canRunOnline()) {
      return;
    }
    history.push(`/app/${appId}/uninstall`);
  };

  const goToAbout = (appId: string) => {
    history.push(`/app/${appId}/about`);
  };

  const GetInstalledAppView = () => {
    const apps: { appName: string; card: JSX.Element }[] = (
      store?.installedApps ?? []
    ).map((installedApp: OpenChannelApps) => ({
      appName: installedApp.name,
      card: (
        <AppCard
          id={installedApp.appId}
          key={installedApp.appId}
          displayAbout
          onAboutClicked={() => goToAbout(installedApp.appId)}
          category={installedApp.customData?.categories?.[0] || ""}
          name={installedApp.name}
          icon={
            installedApp.customData?.icon
              ? `https:${installedApp.customData?.icon}`
              : "default"
          }
          onSelect={position => onSelect(installedApp, position)}
          removalType={AppRemovalType.UNINSTALL}
          onRemovalActionClicked={() => showUninstall(installedApp.appId)}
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

  return <GetInstalledAppView />;
};
