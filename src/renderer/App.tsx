import React from "react";
import { Titlebar } from "@/renderer/components";

import "./styles/all.scss";

const handleSendEvent = () =>
  window.electron?.sendEventToApps("Message from Sidecar");

const handleToggleAppView = () => window.electron?.toggleAppView();

export const App = () => {
  return (
    <div className="sidekick-body">
      <Titlebar />
      <div>
        <h1>SideKick App</h1>
        <button onClick={handleToggleAppView}>Toggle app view</button>
        <button onClick={handleSendEvent}>Send message to Apps</button>
      </div>
    </div>
  );
};
