import React, { useState } from "react";

import { SkButton, SkLoader } from "@commure/sidekick-components-react";
import { useHistory, useLocation } from "react-router";
import { OpenChannelApps } from "@commure/sidekick-utils";
import { IconApp } from "@app/components";

const BASE_CLASS = "sk-uninstall-app";

interface UninstallProps {
  errorMessage: string;
}

const handleCancel = () => {
  history.back();
};

export const Uninstall: React.FC<UninstallProps> = ({}) => {
  const [uninstalling, setUninstalling] = useState(false);
  const history = useHistory();
  const location = useLocation<{ installedApp: OpenChannelApps }>();
  const appToUninstall = location.state.installedApp;
  console.log("appto Delete", appToUninstall);

  const handleUninstall = async (appToUninstall: OpenChannelApps) => {
    setUninstalling(true);
    const response = await window.electron?.ipcRendererInvoke(
      "uninstallApp",
      appToUninstall
    );
    setUninstalling(false);
    if (response.code === 200) {
      history.push("/app-view");
    } else {
      alert(`${response.errors[0].message}`);
    }
  };

  return (
    <div className={BASE_CLASS}>
      {appToUninstall && (
        <div className={`${BASE_CLASS}__logo`}>
          {appToUninstall.customData?.icon === "default" ? (
            <IconApp className={`${BASE_CLASS}__icon-image`} />
          ) : (
            <img
              className={`${BASE_CLASS}__icon-image`}
              src={appToUninstall.customData?.icon}
              alt="App icon"
            />
          )}
        </div>
      )}
      <h2 className={`${BASE_CLASS}__title`}>Uninstall</h2>
      <p className={`${BASE_CLASS}__desc`}>
        Are you sure you want to uninstall {appToUninstall.name}?
      </p>

      <SkButton fit="loose" onClick={() => handleUninstall(appToUninstall)}>
        {uninstalling ? <SkLoader /> : "Uninstall"}
      </SkButton>
      <SkButton
        isDisabled={uninstalling}
        fit="loose"
        variant="secondary"
        onClick={handleCancel}
      >
        Cancel
      </SkButton>
    </div>
  );
};
