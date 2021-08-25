import React, { useEffect, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { IconCollapse, IconCommure, IconSettings } from "@app/components";
import { Icon } from "@uikit/components";

const BASE_CLASS = "sidekick-titlebar";
export const Titlebar: React.FC = () => {
  const [platform, setPlatform] = useState<string | undefined>();
  const history = useHistory();
  const location = useLocation().pathname;

  useEffect(() => {
    window?.electron
      ?.getPlatform()
      .then((response: string) => {
        setPlatform(response);
      })
      .catch((e: Error) => console.error(e));
  }, []);

  const handleToggleView = () => {
    window.electron.toggleView();
  };

  const handleSettingsToggle = () => {
    if (location.includes("/settings")) {
      if (history.length > 1) {
        history.goBack();
      } else {
        history.push(`/appView`);
      }
    } else {
      history.push(`/settings`);
    }
  };

  const isMacOS = platform === "darwin";

  return (
    <div className={BASE_CLASS}>
      <button
        onClick={handleToggleView}
        className={`${BASE_CLASS}_collapse-button`}
      >
        {isMacOS && <IconCollapse className={`${BASE_CLASS}_collapse-icon`} />}
        {!isMacOS && <Icon icon="CLOSE" fill="neutral-white" />}
      </button>
      <IconCommure className={`${BASE_CLASS}_commure-logo`} />
      <button
        className={`${BASE_CLASS}_settings-button`}
        onClick={handleSettingsToggle}
      >
        <IconSettings className={`${BASE_CLASS}_settings-icon`} />
      </button>
    </div>
  );
};
