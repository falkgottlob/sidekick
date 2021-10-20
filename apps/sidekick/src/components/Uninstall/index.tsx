import React, { useState } from "react";

import { ErrorAlert, IconApp } from "@app/components";
import { SkButton, SkLoader } from "@commure/sidekick-components-react";
import { OpenChannelApps } from "@commure/sidekick-utils";

const BASE_CLASS = "sk-uninstall-app";

interface UninstallProps {
  appToUninstall: OpenChannelApps;
  onCancel: () => void;
  onUninstall: () => void;
}

export const Uninstall: React.FC<UninstallProps> = ({
  appToUninstall,
  onCancel,
  onUninstall
}) => {
  const [uninstalling, setUninstalling] = useState(false);
  const [error, setError] = useState("");

  const handleUninstall = async (appToUninstall: OpenChannelApps) => {
    setUninstalling(true);
    const response = await window.electron?.ipcRendererInvoke(
      "uninstallApp",
      appToUninstall
    );
    setUninstalling(false);
    if (response.ownershipId) {
      window.electron?.ipcRendererInvoke("reloadAppStore");
      onUninstall();
    } else if (response?.errors[0]?.message || response?.status !== 200) {
      setError(response?.errors[0]?.message || "No additional information");
    }
  };

  const AppIcon = (): JSX.Element => {
    let icon = "default";
    if (appToUninstall.customData?.icon) {
      icon = `https:${appToUninstall.customData.icon}`;
    }

    return icon === "default" ? (
      <IconApp className={`${BASE_CLASS}__icon-image`} />
    ) : (
      <img className={`${BASE_CLASS}__icon-image`} src={icon} alt="App icon" />
    );
  };

  const getUninstallView = () => {
    return (
      <div className={BASE_CLASS}>
        {appToUninstall && (
          <div className={`${BASE_CLASS}__logo`}>{<AppIcon />}</div>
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
          onClick={onCancel}
        >
          Cancel
        </SkButton>
      </div>
    );
  };

  const getErrorView = (error: string) => {
    return (
      <ErrorAlert
        errorMessage={error}
        loading={uninstalling}
        handleCancel={onCancel}
        handleTryAgain={() => handleUninstall(appToUninstall)}
      />
    );
  };

  return error !== "" ? getErrorView(error) : getUninstallView();
};
