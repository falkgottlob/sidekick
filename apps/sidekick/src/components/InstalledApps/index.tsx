import React from "react";

import { AppCard } from "@app/components";
import { useStore } from "@app/StoreContext";
import { SkLoader } from "@commure/sidekick-components-react";
import { OpenChannelApps } from "@commure/sidekick-utils";

export const InstalledApps: React.FC = () => {
  const store = useStore();
  // TODO: PLAT2-7962 implement uninstall functionality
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
