import React, { useEffect, useState } from "react";

import { IconCommure } from "@app/components";
import { SkButton } from "@commure/sidekick-components-react";
import {
  EventType,
  EventScreen,
  ExpectedLocationState
} from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

const BASE_CLASS = "sk-title-bar";

interface Location {
  pathname: string;
  state: ExpectedLocationState;
}

export const TitleBar: React.FC = () => {
  const [platform, setPlatform] = useState<string | undefined>();
  const [settingsActive, setSettingsActive] = useState<boolean | undefined>(
    false
  );
  const history = useHistory();
  const location: Location = useLocation();
  const [savedState, setSavedState] = useState<Location>(location);

  useEffect(() => {
    window.electron
      ?.getPlatform()
      .then(response => {
        setPlatform(response);
      })
      .catch(e => console.error(e));
  }, []);

  const handleToggleView = () => {
    window.electron.toggleView();
  };

  useEffect(() => {
    if (location.pathname.includes("/settings")) {
      setSettingsActive(true);
    } else {
      setSettingsActive(false);
    }
  }, [location.pathname]);

  const handleSettingsToggle = () => {
    if (location.pathname.includes("/settings")) {
      if (history.length > 1) {
        history.push({
          pathname: savedState.pathname,
          state: savedState.state
        });
        if (savedState.pathname !== "/about-app") {
          // avoid placing browserView over about app section
          window.electron.toggleBrowserView("appView");
        }
      } else {
        history.push("/appView");
      }
    } else {
      setSavedState(location);
      history.push(`/settings`);
      window.electron.toggleBrowserView("remove");
      window.electron.trackEvent(EventType.OPEN_SETTINGS, EventScreen.MAIN);
    }
  };

  const isMacOs = platform === "darwin";
  const settingsActiveClass = settingsActive
    ? `${BASE_CLASS}__settings--active`
    : "";

  return (
    <div className={BASE_CLASS}>
      <SkButton
        onClick={handleToggleView}
        cursor="default"
        isIconOnly
        isOnPrimary
        icon={isMacOs ? "PUSH" : "MINUS"}
      />
      <IconCommure className={`${BASE_CLASS}__logo`} />
      <SkButton
        className={settingsActiveClass}
        onClick={handleSettingsToggle}
        cursor="default"
        isIconOnly
        isOnPrimary
        icon="SETTINGS"
      />
    </div>
  );
};
