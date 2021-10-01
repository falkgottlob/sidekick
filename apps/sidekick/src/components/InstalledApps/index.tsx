import React from "react";

import { AppCard } from "@app/components";
import { useStore } from "@app/StoreContext";
import { OpenChannelApps } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

export const InstalledApps: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  // TODO: PLAT2-7962 implement uninstall functionality

  const onSelect = (appId: string) => {
    const savedInstalled = store?.installLocations || {};
    // const pathToInstalledApp = savedInstalled[appId]
    const pathToInstalledApp =
      "file:///Users/reynadiaz/Library/ApplicationSupport/Electron/dist/index.html";
    if (!pathToInstalledApp) {
      alert(
        "there was an issue launching this app. Please try to refresh this page"
      );
      return;
    }
    history.push({
      pathname: "sidekick-app",
      state: { thing: pathToInstalledApp }
    });
  };

  return (
    <div className="sk-home__apps">
      {/* {store?.installedApps &&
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
            onSelect={() => onSelect(installedApp.appId)}
          />
        ))} */}
      <AppCard
        key={"ouh1834083092e23"}
        id={"ouh1834083092e23"}
        category={"Product"}
        name={"A testing app"}
        onSelect={() => onSelect("ouh1834083092e23")}
      />
    </div>
  );
};
