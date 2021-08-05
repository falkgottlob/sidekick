import React from "react";

const handleToggleView = () => {
  // @ts-ignore: Unreachable code error
  window.electron!.toggleView();
};

const handleSendEvent = () => {
  // @ts-ignore: Unreachable code error
  window.electron!.sendEventToApps("Message from Sidecar");
};

export const Home: React.FC = () => {
  return (
    <div className="sidekick-home-screen">
      <div>
        <h1>SideKick App</h1>
        <button onClick={handleToggleView}>Toggle view</button>
        <button onClick={handleSendEvent}>Send message to Apps</button>
      </div>
    </div>
  );
};
