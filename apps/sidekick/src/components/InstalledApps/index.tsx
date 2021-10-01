import React from "react";

import { AppCard } from "@app/components";
import { useStore } from "@app/StoreContext";
import { OpenChannelApps } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

export const InstalledApps: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  // TODO: PLAT2-7962 implement uninstall functionality

  const onSelect = (app: OpenChannelApps) => {
    const savedInstalled = store?.installLocations || {};
    const pathToInstalledApp = savedInstalled[app.appId];
    if (!pathToInstalledApp) {
      alert(
        "there was an issue launching this app. Please try to refresh this page"
      );
      return;
    }
    history.push({
      pathname: "sidekick-app",
      state: {
        path: pathToInstalledApp,
        appInfo: {
          name: app.name,
          icon: app.customData?.icon
            ? `https:${app.customData?.icon}`
            : undefined,
          category: app.customData?.categories?.join(", ") || ""
        }
      }
    });
  };

  return (
    <div className="sk-home__apps">
      {store?.installedApps &&
        store.installedApps.map((installedApp: OpenChannelApps) => (
          <AppCard
            key={installedApp.appId}
            id={installedApp.appId}
            category={installedApp.customData?.categories?.join(", ") || ""}
            name={installedApp.name}
            icon={
              installedApp.customData?.icon
                ? `https:${installedApp.customData?.icon}`
                : undefined
            }
            onSelect={() => onSelect(installedApp)}
          />
        ))}
    </div>
  );
};
