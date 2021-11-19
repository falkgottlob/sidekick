import React, { useState } from "react";

import { ErrorAlert, IconApp } from "@app/components";
import { SkButton, SkLoader } from "@commure/sidekick-components-react";
import { OpenChannelApps } from "@commure/sidekick-utils";
import { OwnershipModelResponse } from "@openchannel/angular-common-services";
import { Response } from "node-fetch";

const BASE_CLASS = "sk-uninstall-app";

interface UninstallProps {
  appToUninstall: OpenChannelApps;
  onCancel: () => void;
  onUninstall: () => void;
}

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null;
}

function hasErrors(
  val: unknown
): val is { errors: Array<Record<string, unknown>> } {
  return isRecord(val) && "errors" in val && Array.isArray(val.errors);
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
    try {
      const response = await window.electron.uninstallApp(appToUninstall);
      setUninstalling(false);
      if ((response as OwnershipModelResponse)?.ownershipId) {
        window.electron?.reloadAppStore();
        onUninstall();
      } else {
        if (
          (hasErrors(response) && response?.errors[0]?.message) ||
          (response as Response)?.status !== 200
        ) {
          setError(
            (hasErrors(response) &&
              (response?.errors[0]?.message as string | undefined)) ||
              "No additional information"
          );
        }
      }
    } catch (e) {
      console.error(e);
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
        <h2
          className={`${BASE_CLASS}__title`}
          data-testid={`${BASE_CLASS}__title`}
        >
          Uninstall
        </h2>
        <p className={`${BASE_CLASS}__desc`}>
          Are you sure you want to uninstall {appToUninstall.name}?
        </p>
        <SkButton
          ariaLabel={`${BASE_CLASS}__uninstall-button`}
          fit="loose"
          onClick={() => handleUninstall(appToUninstall)}
        >
          {uninstalling ? (
            <div data-testid={`${BASE_CLASS}__loader`}>
              <SkLoader size={12} />
            </div>
          ) : (
            "Uninstall"
          )}
        </SkButton>
        <SkButton
          ariaLabel={`${BASE_CLASS}__cancel-button`}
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
