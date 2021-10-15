import React, { useState } from "react";

import { SidekickAppHeader, Uninstall } from "@app/components";
import { SkButton } from "@commure/sidekick-components-react";
import { OpenChannelApps, Popover } from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

interface ExpectedLocation {
  pathname: string;
  state: {
    displayInfo: {
      categories: string;
      version: number;
      lastUpdated: string;
      devloperName: string | undefined;
    };
    requestingLocation: {
      pathname: string;
      state?: unknown;
    };
    appInfo: {
      app: OpenChannelApps;
    };
  };
}
const BASE_CLASS = "about-app";

export const AboutApp = () => {
  const history = useHistory();
  const location: ExpectedLocation = useLocation();
  const developerInfo = location?.state.displayInfo;
  const [appToUninstall, setAppToUninstall] = useState<
    OpenChannelApps | undefined
  >(undefined);

  const backToApp = () => {
    const stateToPush = location?.state.requestingLocation;
    if (stateToPush.pathname === "/sidekick-app") {
      window.electron.toggleBrowserView("appView");
    }
    history.push(stateToPush);
  };
  const backToList = () => {
    window.electron.closeBrowserView("developerView");
    history.push("/appView");
  };

  const GetAboutAppView = () => {
    return (
      <div className={BASE_CLASS}>
        <div className={`${BASE_CLASS}__header`}>
          <SidekickAppHeader
            onClose={backToList}
            headerInfo={location?.state.appInfo}
            popover={Popover.BOTTOM}
            onRemove={() => setAppToUninstall(location?.state.appInfo.app)}
          />
        </div>
        <div className={`${BASE_CLASS}__body`}>
          {Object.entries(developerInfo).map(([key, value]) => (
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
            onClick={backToApp}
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

  const onUninstall = () => {
    setAppToUninstall(undefined);
    window.electron.closeBrowserView("developerView");
    history.push("app-view");
  };

  return (
    <>
      {appToUninstall ? (
        <Uninstall
          appToUninstall={location.state.appInfo.app}
          onCancel={() => setAppToUninstall(undefined)}
          onUninstall={onUninstall}
        />
      ) : (
        <GetAboutAppView />
      )}
    </>
  );
};
