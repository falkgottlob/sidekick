import React from "react";

import { AppCard } from "@app/components";
import { useStore } from "@app/StoreContext";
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
    </div>
  );
};
