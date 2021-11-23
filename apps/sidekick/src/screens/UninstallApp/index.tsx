import { useState, useEffect } from "react";

import { ErrorAlert, IconApp } from "@app/components";
import { useStore } from "@app/StoreContext";
import { SkButton, SkLoader } from "@commure/sidekick-components-react";
import { OpenChannelApps, UninstallResponse } from "@commure/sidekick-utils";
import { useHistory, useParams } from "react-router-dom";

const BASE_CLASS = "sk-uninstall-app";

function isRecord(val: unknown): val is Record<string, unknown> {
  return typeof val === "object" && val !== null;
}

function hasErrors(
  val: unknown
): val is { errors: Array<Record<string, unknown>> } {
  return isRecord(val) && "errors" in val && Array.isArray(val.errors);
}

export const UninstallApp = () => {
  const [uninstalling, setUninstalling] = useState(false);
  const [error, setError] = useState("");
  const history = useHistory();
  const { appId } = useParams<{ appId: string }>();
  const store = useStore();
  const [betaAppToUninstall, setBetaAppToUninstall] =
    useState<OpenChannelApps>();

  useEffect(() => {
    const app = store?.installedApps?.filter(appDetails => {
      return appDetails.appId === appId;
    });
    if (app) {
      setBetaAppToUninstall(app[0]);
    }
  }, [store, appId, betaAppToUninstall]);

  const handleUninstall = async () => {
    setUninstalling(true);
    let response: UninstallResponse;
    if (!betaAppToUninstall) return;
    response = await window.electron?.uninstallApp(betaAppToUninstall);
    window.electron.closeBrowserView();
    setUninstalling(false);

    if (!isRecord(response)) {
      throw new Error("Uninstall App response was not an object, ABORT!");
    }

    if (response.ownershipId) {
      window.electron?.reloadAppStore();
      history.push("/home");
    } else if (
      (hasErrors(response) && response?.errors[0]?.message) ||
      response?.status !== 200
    ) {
      setError(
        (hasErrors(response) &&
          (response?.errors[0]?.message as string | undefined)) ||
          "No additional information"
      );
    }
  };

  const AppIcon = (): JSX.Element => {
    let icon = "default";
    if (betaAppToUninstall?.customData?.icon) {
      icon = `https:${betaAppToUninstall.customData.icon}`;
    }

    return icon === "default" ? (
      <IconApp className={`${BASE_CLASS}__icon-image`} />
    ) : (
      <img className={`${BASE_CLASS}__icon-image`} src={icon} alt="App icon" />
    );
  };

  const handleCancel = () => {
    history.goBack();
  };

  if (error) {
    return (
      <ErrorAlert
        errorMessage={error}
        loading={uninstalling}
        handleCancel={handleCancel}
        handleTryAgain={handleUninstall}
      />
    );
  }

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__logo`}>{<AppIcon />}</div>
      <h2 className={`${BASE_CLASS}__title`}>Uninstall</h2>
      <p
        className={`${BASE_CLASS}__desc`}
        data-testid={`${BASE_CLASS}__description`}
      >
        Are you sure you want to uninstall {betaAppToUninstall?.name}?
      </p>
      <SkButton
        fit="loose"
        onClick={handleUninstall}
        data-testid={`${BASE_CLASS}__uninstall`}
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
        isDisabled={uninstalling}
        fit="loose"
        variant="secondary"
        onClick={handleCancel}
        data-testid={`${BASE_CLASS}__cancel`}
      >
        Cancel
      </SkButton>
    </div>
  );
};
