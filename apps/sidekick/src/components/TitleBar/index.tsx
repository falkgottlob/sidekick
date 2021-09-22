import React, { useEffect, useState } from "react";

import { IconCommure } from "@app/components";
import { SkButton, SkIcon } from "@commure/sidekick-components-react";
import { EventType, EventScreen } from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

const BASE_CLASS = "sk-title-bar";

export const TitleBar: React.FC = () => {
  const [platform, setPlatform] = useState<string | undefined>();
  const [settingsActive, setSettingsActive] = useState<boolean | undefined>(
    false
  );

  const history = useHistory();
  const location = useLocation().pathname;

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
    if (location.includes("/settings")) {
      setSettingsActive(true);
    } else {
      setSettingsActive(false);
    }
  }, [location]);

  const handleSettingsToggle = () => {
    if (location.includes("/settings")) {
      if (history.length > 1) {
        history.goBack();
        window.electron.toggleSettingsInBrowserView("appView");
      } else {
        history.push(`/appView`);
      }
    } else {
      history.push(`/settings`);
      window.electron.toggleSettingsInBrowserView("settings");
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
      >
        {isMacOs && <SkIcon icon="PUSH" color="neutral-white" />}
        {!isMacOs && <SkIcon icon="CLOSE" color="neutral-white" />}
      </SkButton>
      <IconCommure className={`${BASE_CLASS}__logo`} />
      <SkButton
        className={settingsActiveClass}
        onClick={handleSettingsToggle}
        cursor="default"
        isIconOnly
        isOnPrimary
      >
        <SkIcon icon="SETTINGS" color="neutral-white" />
      </SkButton>
    </div>
  );
};
