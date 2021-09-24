import React, {useState, useEffect} from "react";
import { AppCard } from "@app/components";
import {
    AppStatus
  } from "@commure/sidekick-utils";
 
type SidekickInstalledApp = {
  id: string;
  category: string;
  name: string;
}

export const InstalledApps: React.FC = () => {
    const [installedApps, setInstalledApps] = useState<SidekickInstalledApp[]>([])
    useEffect(() =>{
        async function fetchInstalledApps(): Promise<SidekickInstalledApp[]> {
            return await window.electron.fetchInstalledApps();
          }
        setInstalledApps([{
            id: "123456",
            name: "Testing this app thang",
            category: "Productivity"
        }])
    })
    return(
        <div className="sk-home__apps">
        {installedApps.map(installedApp => (
          <AppCard
            key={installedApp.id}
            id={installedApp.id}
            category={installedApp.category}
            name={installedApp.name}
            onSelect={() => {console.log("Installed apps, I am selecting")}}
            onDelete={() => {console.log("Installed apps, I am deleting")}}
          />
        ))}
      </div>
    )
}