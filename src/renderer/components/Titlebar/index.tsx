import React from "react";
import { IconCollapse, IconCommure, IconSettings } from "../Icons";

const BASE_CLASS = "sidekick-titlebar";
export const Titlebar: React.FC = () => {
  const handleToggleView = () => {
    window.electron?.toggleView();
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
      <button className={`${BASE_CLASS}_settings-button`}>
        <IconSettings className={`${BASE_CLASS}_settings-icon`} />
      </button>
    </div>
  );
};
