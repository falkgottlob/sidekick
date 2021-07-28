import React from "react";
import { IconCollapse, IconCommure, IconSettings } from "../Icons";

const BASE_CLASS = "sidekick-titlebar";
const Titlebar: React.FC = () => {
  const handleToggleView = () => {
    window.electron?.toggleView();
  };

  return (
    <div className={BASE_CLASS}>
      <button
        onClick={handleToggleView}
        className={`${BASE_CLASS}_collapse-button`}
      >
        <IconCollapse size={16} />
      </button>
      <IconCommure className={`${BASE_CLASS}_commure-logo`} />
      <button className={`${BASE_CLASS}_settings-button`}>
        <IconSettings size={16} />
      </button>
    </div>
  );
};

export default Titlebar;
