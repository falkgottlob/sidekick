import React, { useState, useEffect } from "react";

import { AppCard } from "@app/components";
import { useStore } from "@app/StoreContext";
import { OpenChannelApps, SidekickInstalledApp } from "@commure/sidekick-utils";

export const InstalledApps: React.FC = () => {
  const [installedApps, setInstalledApps] = useState<SidekickInstalledApp[]>(
    []
  );
  const store = useStore();

  useEffect(() => {
    async function fetchInstalledApps(): Promise<OpenChannelApps[]> {
      return await window.electron.fetchInstalledApps();
    }
    if (store?.isAuthenticated) {
      fetchInstalledApps().then((installedApps: OpenChannelApps[]) => {
        const formattedApps: SidekickInstalledApp[] = installedApps.map(
          appData => {
            return {
              id: appData.appId,
              name: appData.name,
              category: appData.customData?.categories?.join(", ") || "",
              icon: appData.customData?.icon
                ? `https:${appData.customData?.icon}`
                : undefined
            };
          }
        );
        setInstalledApps(formattedApps);
      });
    }
  }, [store]);
  return (
    <div className="sk-home__apps">
      {installedApps.map(installedApp => (
        <AppCard
          key={installedApp.id}
          id={installedApp.id}
          category={installedApp.category}
          name={installedApp.name}
          onSelect={() => {
            console.log("Installed apps, I am selecting");
          }}
          onDelete={() => {
            console.log("Installed apps, I am deleting");
          }}
        />
      ))}
    </div>
  );
};
