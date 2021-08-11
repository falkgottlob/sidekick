import React from "react";
import { IconPlus } from "../../components/Icons";

const handleSendEvent = () =>
  window.electron!.sendEventToApps("Message from Sidecar");
const handleToggleAppView = () => window.electron!.toggleAppView();
const handleUploadLocalApp = () => window.electron!.uploadLocalApp();

export const Home: React.FC = () => {
  return (
    <div className="sidekick-home-screen">
      <div>
        <h1>SideKick App</h1>
        <button onClick={handleToggleAppView}>Toggle view</button>
        <button onClick={handleSendEvent}>Send message to Apps</button>
      </div>
      <div>
        <div className="sidekick-home-title-section">
          <h4>Local Apps</h4>
          <button>
            <IconPlus />
          </button>
        </div>

        <button
          className="sidekick-home-section-button"
          onClick={handleUploadLocalApp}
        >
          Choose an app to test
        </button>
      </div>
    </div>
  );
};
