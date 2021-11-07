import { useState, useEffect } from "react";

import { SidekickAppHeader } from "@app/components";
import { useStore } from "@app/StoreContext";
import { SkButton } from "@commure/sidekick-components-react";
import { OpenChannelApps, Popover } from "@commure/sidekick-utils";
import { useHistory, useParams } from "react-router-dom";

const BASE_CLASS = "about-app";

export const AboutApp = () => {
  const history = useHistory();
  const store = useStore();

  const { appId } = useParams<{ appId: string }>();

  const [appDetails, setAppDetails] = useState<OpenChannelApps>();

  const [appDisplayInfo, setAppDisplayInfo] = useState<{
    "Other categories": string;
    Version: number;
    "Last updated on": string;
    "Created by": string | undefined;
  }>();

  useEffect(() => {
    (async () => {
      const [installedApp] =
        store?.installedApps.filter(apps => apps.appId === appId) || [];

      setAppDetails(installedApp);

      const developers = (await window.electron.getDeveloperInfo()) || {};
      const date = new Date(installedApp.lastUpdated);
      const [month, day, year] = [
        date.getMonth(),
        date.getDate(),
        date.getFullYear()
      ];
      const displayInfo = {
        "Other categories":
          installedApp.customData["other-categories"]?.join(", ") || "",
        Version: installedApp.version,
        "Last updated on": `${month}/${day}/${year}`,
        "Created by": developers[installedApp.developerId]?.name
      };

      setAppDisplayInfo(displayInfo);
    })();
  }, [store?.installedApps, appId]);

  if (appDetails === undefined || appDisplayInfo === undefined) {
    return <div>uh oh</div>;
  }

  const headerDetails = {
    name: appDetails.name,
    category: appDetails.customData.categories?.[0] || "",
    id: appDetails.appId,
    icon: appDetails.customData.icon
  };

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__header`}>
        <SidekickAppHeader
          // TODO - WHEN EVERYTHING IS LIKE THIS
          onClose={() => history.push(`/app-view`)}
          popover={Popover.BOTTOM}
          headerDetails={headerDetails}
        />
      </div>
      <div className={`${BASE_CLASS}__body`}>
        {Object.entries(appDisplayInfo).map(([key, value]) => (
          <div className={`${BASE_CLASS}__item`} key={key}>
            <p className={`${BASE_CLASS}__item-title`}>
              {key === "Created by" ? value && key : key}
            </p>
            <p className={`${BASE_CLASS}__item-info`}>
              {key === "Created by" ? value && value : value || "-"}
            </p>
          </div>
        ))}
      </div>
      <div className={`${BASE_CLASS}__footer`}>
        <SkButton
          // TODO - WHEN EVERYTHING IS LIKE THIS
          onClick={() => history.push("/app-view")}
          fit="loose"
          variant="secondary"
          data-testid="sk-settings-quit"
          isOnPrimary
        >
          Back to App
        </SkButton>
      </div>
    </div>
  );
};
