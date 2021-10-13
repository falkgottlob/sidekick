import React, { useState } from "react";

import { ErrorBoundary, IconApp } from "@app/components";
import { SkButton, SkLoader } from "@commure/sidekick-components-react";
import { OpenChannelApps } from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router";

const BASE_CLASS = "sk-uninstall-app";

interface UninstallProps {
  errorMessage: string;
}

export const Uninstall: React.FC<UninstallProps> = () => {
  const [uninstalling, setUninstalling] = useState(false);
  const [error, setError] = useState("");
  const history = useHistory();
  const location = useLocation<{ installedApp: OpenChannelApps }>();
  const appToUninstall = location.state.installedApp;

  const handleCancel = () => {
    history.goBack();
  };

  const handleUninstall = async (appToUninstall: OpenChannelApps) => {
    setUninstalling(true);
    const response = await window.electron?.ipcRendererInvoke(
      "uninstallApp",
      appToUninstall
    );
    setUninstalling(false);
    if (response.ownershipId) {
      window.electron?.ipcRendererInvoke("reloadAppStore");
      history.push("/app-view");
    } else if (response?.errors[0]?.message || response?.status !== 200) {
      setError(response?.errors[0]?.message || "No additional information");
    }
  };

  const getUninstallView = () => {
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
          {uninstalling ? <SkLoader size={12} /> : "Uninstall"}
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

  const getErrorView = (error: string) => {
    return (
      <ErrorBoundary
        errorMessage={error}
        loading={uninstalling}
        handleCancel={handleCancel}
        handleTryAgain={() => handleUninstall(appToUninstall)}
      />
    );
  };

  return error !== "" ? getErrorView(error) : getUninstallView();
};
