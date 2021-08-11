import React from "react";
import { useHistory, useLocation } from "react-router-dom";
import { IconCollapse, IconCommure, IconSettings } from "../Icons";

const BASE_CLASS = "sidekick-titlebar";
export const Titlebar: React.FC = () => {
  const history = useHistory();
  const location = useLocation().pathname;

  const handleToggleView = () => {
    window.electron?.toggleView();
  };

  const handleSettingsToggle = () => {
    if (location.includes("/settings")) {
      history.goBack();
    } else {
      history.push(`/settings`);
    }
  };

  return (
    <div className={BASE_CLASS}>
      <button
        onClick={handleToggleView}
        className={`${BASE_CLASS}_collapse-button`}
      >
        <IconCollapse className={`${BASE_CLASS}_collapse-icon`} />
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
