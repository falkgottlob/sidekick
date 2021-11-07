import React, { useState, useEffect, useCallback } from "react";

import { ErrorAlert, SidekickAppHeader, Uninstall } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import {
  APP_TRANSITION,
  PROJECT_ERROR
} from "@app/screens/AppLaunch/constants";
import {
  ExpectedLocationState,
  OpenChannelApps
} from "@commure/sidekick-utils";
import { motion } from "framer-motion";
import { useHistory, useLocation } from "react-router-dom";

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
  const location = useLocation<ExpectedLocationState>();
  const { path, appInfo, position } = location.state;
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [appToUninstall, setAppToUninstall] = useState<
    OpenChannelApps | undefined
  >(undefined);
  const [retryToggle, setRetryToggle] = useState<boolean>(false);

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

  useEffect(() => {
    const validatePath = async () => {
      const currentPlatform = await electronWindow
        ?.getPlatform()
        .catch(err => console.error(err));
      const pathToValidate =
        currentPlatform === "darwin"
          ? path.split("file://")[1]
          : path.split("file:///")[1];
      try {
        const folderContents = await electronWindow?.ipcRendererInvoke(
          "readDirectoryContents",
          pathToValidate
        );
        const verifiedHash = await electronWindow?.ipcRendererInvoke(
          "checkHashedValue",
          pathToValidate,
          appInfo.app.safeName?.[0],
          appInfo.app.version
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
        launchBrowserView(`${path}/index.html`);
      } catch (error) {
        addError(
          `We couldn’t load ${appInfo.app.name}. It may have an unexpected bundle type.`
        );
      }
    };

    if (path) {
      validatePath().catch(e => console.error(e));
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
  }, [path, appInfo, addError, retryToggle]);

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

  const headerDetails = {
    name: appInfo.app.name,
    category: appInfo.app.customData.categories?.[0] || "",
    id: appInfo.app.appId,
    icon: appInfo.app.customData.icon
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
        y: position?.y || 0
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
        onRemove={() => uninstall(appInfo.app)}
        displayAbout
      />
      <AppDeveloperBody isLoading={loading} />
    </motion.div>
  );
};
