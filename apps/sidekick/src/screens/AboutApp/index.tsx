import React from "react";

import { SidekickAppHeader } from "@app/components";
import { SkButton } from "@commure/sidekick-components-react";
import { OpenChannelApps } from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

interface Location {
  pathname: string;
  state: {
    displayInfo: {
      devloperName: string | undefined;
      lastUpdated: string;
      version: number;
      categories: string | undefined;
    };
    requestingLocation: {
      pathname: string;
      state?: unknown;
    };
    appInfo: {
      app: OpenChannelApps;
      uninstall: () => void;
    };
  };
}
const BASE_CLASS = "about-app";

export const AboutApp = () => {
  const history = useHistory();
  const location: Location = useLocation();
  const developerInfo = location.state?.displayInfo;

  const backToApp = () => {
    const stateToPush = location.state.requestingLocation;
    if (stateToPush.pathname === "/sidekick-app") {
      window.electron.toggleBrowserView("appView");
    }
    history.push(stateToPush);
  };
  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__header`}>
        <SidekickAppHeader
          onClose={backToApp}
          headerInfo={location.state?.appInfo}
        />
      </div>
      <div className={`${BASE_CLASS}__body`}>
        {Object.entries(developerInfo).map(([key, value]) => (
          <div className={`${BASE_CLASS}__item`} key={key}>
            <p className={`${BASE_CLASS}__item-title`}>{key}</p>
            <p className={`${BASE_CLASS}__item-info`}>{value || "undefined"}</p>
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
