import React, { useEffect, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { EventType, EventScreen } from "@commure/sidekick-utils";
import { SkIcon } from "@commure/sidekick-components-react";
import { IconCollapse, IconCommure, IconSettings } from "@app/components";

const BASE_CLASS = "sidekick-title-bar";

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

  const isMacOS = platform === "darwin";

  const getSettingsButtonClass = () => {
    const settingsBaseClass = `${BASE_CLASS}_settings-button`;
    return settingsActive
      ? `${settingsBaseClass} ${settingsBaseClass}--active`
      : settingsBaseClass;
  };

  return (
    <div className={BASE_CLASS}>
      <button
        onClick={handleToggleView}
        className={`${BASE_CLASS}_collapse-button`}
      >
        {isMacOS && <IconCollapse className={`${BASE_CLASS}_collapse-icon`} />}
        {!isMacOS && <SkIcon icon="CLOSE" color="neutral-white" />}
      </button>
      <IconCommure className={`${BASE_CLASS}_commure-logo`} />
      <button
        className={getSettingsButtonClass()}
        onClick={handleSettingsToggle}
      >
        <IconSettings className={`${BASE_CLASS}_settings-icon`} />
      </button>
    </div>
  );
};
