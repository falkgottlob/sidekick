import React, { useEffect, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { IconCollapse, IconCommure, IconSettings } from "@/renderer/components";
import { DisplayUserInfo } from "@/renderer/types";
import { Icon } from "@uikit/components";

const BASE_CLASS = "sidekick-titlebar";
export const Titlebar: React.FC = () => {
  const [userInfo, setUserInfo] = useState<DisplayUserInfo | undefined>();
  const [platform, setPlatform] = useState<string | undefined>();
  const history = useHistory();
  const location = useLocation().pathname;

  useEffect(() => {
    window.electron.electronToReact(
      "user-information",
      (userInformation: DisplayUserInfo[]) => {
        userInformation.length && setUserInfo(userInformation[0]);
      }
    );
    // TODO: We may want too fetch this from OpenChannel directly at this point. Once the app refreshes we no longer have the user name.
  }, [userInfo]);

  useEffect(() => {
    window.electron
      .getPlatform()
      .then(response => {
        setPlatform(response);
      })
      .catch(e => console.error(e));
  }, []);

  const handleToggleView = () => {
    window.electron.toggleView();
  };

  const handleSettingsToggle = () => {
    if (location.includes("/settings")) {
      history.goBack();
      console.log(location, "Going back");
    } else {
      history.push(`/settings/${userInfo?.userName}-${userInfo?.userEmail}`);
      console.log(location, "TRYING TO GO TO SETTINGS");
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
