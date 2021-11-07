import React, { useState, useEffect, useCallback } from "react";

import { ErrorAlert, SidekickAppHeader, Uninstall } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import {
  APP_TRANSITION,
  PROJECT_ERROR
} from "@app/screens/AppLaunch/constants";
import { useStore } from "@app/StoreContext";
import {
  ExpectedLocationState,
  OpenChannelApps
} from "@commure/sidekick-utils";
import { motion } from "framer-motion";
import { useHistory, useLocation, useParams } from "react-router-dom";

const electronWindow = window?.electron;

const checkFolderContents = (folder: string[]) => {
  const mandatoryFiles = ["index.html", "sidekick.json"];
  return mandatoryFiles.every(file => folder.includes(file));
};

const launchBrowserView = (path: string) => {
  electronWindow?.openBrowserView({ type: "app", url: path });
};

export const SidekickApp: React.FC = () => {
  const history = useHistory();
  const { appId } = useParams<{ appId: string }>();

  const location = useLocation<ExpectedLocationState>();
  const store = useStore();
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [appToUninstall, setAppToUninstall] = useState<
    OpenChannelApps | undefined
  >(undefined);
  const [retryToggle, setRetryToggle] = useState<boolean>(false);
  const [appDetails, setAppDetails] = useState<OpenChannelApps>();

  const addError = useCallback(
    (error: string) => {
      setErrorMessage(error);
      setLoading(false);
    },
    [setErrorMessage, setLoading]
  );

  const uninstall = (appToUninstall: OpenChannelApps) => {
    window.electron.setVisibleBrowserView(false);
    setAppToUninstall(appToUninstall);
  };

  const validatePath = useCallback(
    async (pathInput: string, appDetails: OpenChannelApps) => {
      const currentPlatform = await electronWindow
        ?.getPlatform()
        .catch(err => console.error(err));
      const pathToValidate =
        currentPlatform === "darwin"
          ? pathInput.split("file://")[1]
          : pathInput.split("file:///")[1];
      try {
        const folderContents = await electronWindow?.ipcRendererInvoke(
          "readDirectoryContents",
          pathToValidate
        );
        const verifiedHash = await electronWindow?.ipcRendererInvoke(
          "checkHashedValue",
          pathToValidate,
          appDetails.safeName?.[0],
          appDetails.version
        );
        if (verifiedHash.status !== "200") {
          addError(
            `Verification Error: ${verifiedHash.status}. Please check your network connection, refresh the page and try again. If the issue persists check in with the Sidekick team to report the error.`
          );
          return;
        }
        if (!verifiedHash.validHash) {
          addError(
            "Unable to verify this app. Please try to uninstall and install again."
          );
          return;
        }
        if (!checkFolderContents(folderContents)) {
          addError(PROJECT_ERROR);
          return;
        }
        launchBrowserView(`${pathInput}/index.html`);
      } catch (error) {
        addError(
          `We couldn’t load ${appDetails.name}. It may have an unexpected bundle type.`
        );
      }
    },
    [addError]
  );

  useEffect(() => {
    (async () => {
      const [installedApp] =
        store?.installedApps.filter(apps => apps.appId === appId) || [];

      setAppDetails(installedApp);

      const savedInstalled = store?.installLocations || {};
      const pathToInstalledApp = savedInstalled[appId].location;

      if (pathToInstalledApp) {
        validatePath(pathToInstalledApp, installedApp).catch(e =>
          console.error(e)
        );
        electronWindow?.receiveMessage("did-finish-load", () => {
          setLoading(false);
        });
        electronWindow?.receiveMessage("did-fail-load", (error: unknown[]) => {
          const [[errorMessage]] = error as [string[], string];
          addError(errorMessage);
        });
      }
      return () => {
        electronWindow?.unsubscribeIpc("did-finish-load");
        electronWindow?.unsubscribeIpc("did-fail-load");
      };
    })();
  }, [store, validatePath, appId, addError, retryToggle]);

  const handleClose = async () => {
    electronWindow?.closeBrowserView();
    if (errorMessage) {
      setErrorMessage("");
    }
    history.push("/app-view");
  };

  const handleTryAgain = () => {
    setLoading(true);
    setErrorMessage("");
    setRetryToggle(!retryToggle);
  };

  if (errorMessage) {
    return (
      <ErrorAlert
        errorMessage={errorMessage || ""}
        handleTryAgain={handleTryAgain}
        handleCancel={handleClose}
      />
    );
  }

  const onCancelUninstall = () => {
    window.electron.setVisibleBrowserView(true);
    setAppToUninstall(undefined);
  };
  const onUninstall = () => {
    setAppToUninstall(undefined);
    window.electron.closeBrowserView();
    history.push("app-view");
  };

  if (appDetails === undefined) {
    return <div>uh oh </div>;
  }

  const headerDetails = {
    name: appDetails.name,
    category: appDetails.customData.categories?.[0] || "",
    id: appDetails.appId,
    icon: appDetails.customData.icon
  };

  return appToUninstall ? (
    <Uninstall
      appToUninstall={appToUninstall}
      onCancel={onCancelUninstall}
      onUninstall={onUninstall}
    />
  ) : (
    <motion.div
      className="sk-app-remote"
      initial={{
        height: 64,
        y: location.state?.position?.y || 0
      }}
      animate={{
        height: "calc(100vh - 48px)",
        y: 0,
        transition: APP_TRANSITION
      }}
    >
      <SidekickAppHeader
        onClose={() => handleClose()}
        headerDetails={headerDetails}
        onRemove={() => uninstall(appDetails)}
        displayAbout
      />
      <AppDeveloperBody isLoading={loading} />
    </motion.div>
  );
};
