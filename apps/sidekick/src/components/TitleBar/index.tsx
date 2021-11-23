import React, { useEffect, useState } from "react";

import { IconCommure, IconOfflineState, ToolTip } from "@app/components";
import { useStore } from "@app/StoreContext";
import { SkButton } from "@commure/sidekick-components-react";
import {
  EventType,
  EventScreen,
  ExpectedLocationState
} from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

const BASE_CLASS = "sk-title-bar";
const OFFLINE_MESSAGE =
  " You are currently working offline, some of the actions might be restricted.";
interface Location {
  pathname: string;
  state: ExpectedLocationState;
}

export const TitleBar: React.FC = () => {
  const [settingsActive, setSettingsActive] = useState<boolean | undefined>(
    false
  );
  const store = useStore();
  const history = useHistory();
  const location: Location = useLocation();
  const [savedState, setSavedState] = useState<Location>(location);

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
          window.electron.setVisibleBrowserView(true);
        }
      } else {
        history.push("/appView");
      }
    } else {
      setSavedState(location);
      history.push(`/settings`);
      window.electron.setVisibleBrowserView(false);
      window.electron.trackEvent(EventType.OPEN_SETTINGS, EventScreen.MAIN);
    }
  };

  const settingsActiveClass = settingsActive
    ? `${BASE_CLASS}__settings--active`
    : "";

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__left-icons`}>
        <SkButton
          onClick={handleToggleView}
          cursor="default"
          isIconOnly
          isOnPrimary
          icon="PUSH"
        />
      </div>
      <IconCommure className={`${BASE_CLASS}__logo`} />
      <div className={`${BASE_CLASS}__right-icons`}>
        {store?.isOffline && (
          <ToolTip message={OFFLINE_MESSAGE}>
            <IconOfflineState className={`${BASE_CLASS}__offline__logo`} />
          </ToolTip>
        )}
        <SkButton
          className={settingsActiveClass}
          onClick={handleSettingsToggle}
          cursor="default"
          isIconOnly
          isOnPrimary
          icon="SETTINGS"
        />
      </div>
    </div>
  );
};
