import React, { useEffect, useState } from "react";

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

  useEffect(() => {
    return () => {
      console.log("byebye");
    };
  }, []);

  const routeToInstalledApp = (
    pathToInstalledApp: string,
    app: OpenChannelApps
  ) => {
    history.push({
      pathname: "sidekick-app",
      state: {
        path: pathToInstalledApp,
        appInfo: {
          app,
          aboutApp: (app: OpenChannelApps, requestingLocation: any) =>
            displayAboutInfo(app, requestingLocation)
        }
      }
    });
  };
  const onSelect = async (app: OpenChannelApps) => {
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
    routeToInstalledApp(pathToInstalledApp, app);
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
      "Last updated": `${month}/${day}/${year}`,
      "Created by": developers[app.developerId]?.name
    };
  };

  const displayAboutInfo = async (
    app: OpenChannelApps,
    requestingLocation: any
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

  const onCancelUninstall = () => {
    setAppToUninstall(undefined);
  };

  const onUninstall = () => {
    setAppToUninstall(undefined);
    //history.push("/app-view");
  };

  const GetInstalledAppView = () => {
    return (
      <div className="sk-home__apps">
        {store?.installedApps &&
          store.installedApps.map((installedApp: OpenChannelApps) => (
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
            <p className="loading-app__text">
              Installing {store?.newAppLoading}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {!!appToUninstall ? (
        <Uninstall
          appToUninstall={appToUninstall}
          onCancel={onCancelUninstall}
          onUninstall={onUninstall}
        />
      ) : (
        <GetInstalledAppView />
      )}
    </>
  );
};
