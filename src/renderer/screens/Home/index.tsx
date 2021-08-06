import React from "react";

const handleSendEvent = () =>
  window.electron!.sendEventToApps("Message from Sidecar");
const handleToggleAppView = () => window.electron!.toggleAppView();

export const Home: React.FC = () => {
  return (
    <div className="sidekick-home-screen">
      <div>
        <h1>SideKick App</h1>
        <button onClick={handleToggleAppView}>Toggle view</button>
        <button onClick={handleSendEvent}>Send message to Apps</button>
      </div>
    </div>
  );
};
