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
          app,
          aboutApp: (
            app: OpenChannelApps,
            requestingLocation: {
              pathname: string;
              state?: unknown;
            }
          ) => displayAboutInfo(app, requestingLocation)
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

  const formatDeveloperInfo = async (app: OpenChannelApps) => {
    const developers = (await window.electron.getDeveloperInfo()) || {};
    const date = new Date(app.lastUpdated);
    const [month, day, year] = [
      date.getMonth(),
      date.getDate(),
      date.getFullYear()
    ];
    return {
      "Other categories": app.customData["other-categories"]?.join(", ") || "",
      Version: app.version,
      "Last updated on": `${month}/${day}/${year}`,
      "Created by": developers[app.developerId]?.name
    };
  };

  const displayAboutInfo = async (
    app: OpenChannelApps,
    requestingLocation: {
      pathname: string;
      state?: unknown;
    }
  ) => {
    const displayInfo = await formatDeveloperInfo(app);
    history.push({
      pathname: "about-app",
      state: {
        displayInfo,
        requestingLocation,
        appInfo: {
          app,
          uninstall: uninstallApp
        }
      }
    });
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
          onAbout={() =>
            displayAboutInfo(installedApp, { pathname: "/app-view" })
          }
          category={installedApp.customData?.categories?.[0] || ""}
          name={installedApp.name}
          icon={
            installedApp.customData?.icon
              ? `https:${installedApp.customData?.icon}`
              : "default"
          }
          onSelect={position => onSelect(installedApp, position)}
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

  if (appToUninstall) {
    return (
      <Uninstall
        appToUninstall={appToUninstall}
        onCancel={onFinish}
        onUninstall={onFinish}
      />
    );
  }

  return <GetInstalledAppView />;
};
