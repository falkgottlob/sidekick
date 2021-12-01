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

  const [installedApp, setInstalledApp] = useState<OpenChannelApps>();

  const [appDisplayInfo, setAppDisplayInfo] = useState<{
    "Other categories": string;
    Version: number;
    "Last updated on": string;
    "Created by": string | undefined;
  }>();

  const setDisplayInfo = async (installedApp: OpenChannelApps) => {
    const date = new Date(installedApp.lastUpdated);
    const [month, day, year] = [
      date.getMonth(),
      date.getDate(),
      date.getFullYear()
    ];
    const developers = (await window.electron.getDeveloperInfo()) || {};

    const displayInfo = {
      "Other categories":
        installedApp.customData["other-categories"]?.join(", ") || "",
      Version: installedApp.version,
      "Last updated on": `${month}/${day}/${year}`,
      "Created by": developers[installedApp.developerId]?.name
    };

    setAppDisplayInfo(displayInfo);
  };

  useEffect(() => {
    const [app] =
      store?.installedApps?.filter(apps => apps.appId === appId) || [];
    if (app) {
      setInstalledApp(app);
      (async () => {
        await setDisplayInfo(app);
      })();
    }
  }, [store, appId]);

  if (installedApp === undefined || appDisplayInfo === undefined) {
    return (
      <div>
        Unexpected error, some of the values needed to load this page are not
        available.
      </div>
    );
  }

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__header`}>
        <SidekickAppHeader
          onClose={() => history.push("/home")}
          popover={Popover.BOTTOM}
          appInfo={installedApp}
        />
      </div>
      <div
        className={`${BASE_CLASS}__body`}
        data-testid={`${BASE_CLASS}__body`}
      >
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
          onClick={() => history.goBack()}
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
