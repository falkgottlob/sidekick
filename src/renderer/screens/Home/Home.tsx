import React, { useEffect, useState } from "react";
import { UserDisplay } from "@/renderer/components";
import { DisplayUserInfo } from "@/renderer/types";

const handleSendEvent = () =>
  window.electron!.sendEventToApps("Message from Sidecar");
const handleToggleAppView = () => window.electron!.toggleAppView();

export const Home: React.FC = () => {
  const [userInfo, setUserInfo] = useState<DisplayUserInfo | undefined>();
  useEffect(() => {
    window.electron!.electronToReact(
      "user-information",
      (userInformation: DisplayUserInfo[]) => {
        userInformation.length && setUserInfo(userInformation[0]);
      }
    );
  }, [userInfo]);
  return (
    <div className="sidekick-home-screen">
      <div>
        <h1>SideKick App</h1>
        <button onClick={handleToggleAppView}>Toggle view</button>
        <button onClick={handleSendEvent}>Send message to Apps</button>
        {userInfo && (
          <UserDisplay
            userName={userInfo.userName}
            userEmail={userInfo.userEmail}
          />
        )}
      </div>
    </div>
  );
};
