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
import { motion, useAnimation } from "framer-motion";
import { useHistory, useLocation } from "react-router-dom";

import { createAppViewBoundaries } from "../helpers";

const electronWindow = window?.electron;

const checkFolderContents = (folder: string[]) => {
  const mandatoryFiles = ["index.html", "sidekick.json"];
  return mandatoryFiles.every(file => folder.includes(file));
};

export const SidekickApp: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const location = useLocation<ExpectedLocationState>();
  const { path, appInfo, position } = location.state;
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [appToUninstall, setAppToUninstall] = useState<
    OpenChannelApps | undefined
  >(undefined);
  const [retryToggle, setRetryToggle] = useState<boolean>(false);
  const appRemoteBodyId = "sk-app-remote-body";

  const addError = useCallback(
    (error: string) => {
      setErrorMessage(error);
      setLoading(false);
    },
    [setErrorMessage, setLoading]
  );

  const uninstall = (appToUninstall: OpenChannelApps) => {
    electronWindow.setVisibleBrowserView(false);
    setAppToUninstall(appToUninstall);
  };

  useEffect(() => {
    const bounds = createAppViewBoundaries(appRemoteBodyId);
    if (bounds) {
      electronWindow?.setBoundsBrowserView(bounds);
    }
  }, [store?.isOffline, store?.execOfflineAction]);

  const controls = useAnimation();

  useEffect(() => {
    let canceled = false;
    const validatePath = async () => {
      const animation = controls.start({
        flex: 1,
        y: 0,
        transition: APP_TRANSITION
      });

      const currentPlatform = await electronWindow
        ?.getPlatform()
        .catch(err => console.error(err));
      const pathToValidate =
        currentPlatform === "darwin"
          ? path.split("file://")[1]
          : path.split("file:///")[1];
      try {
        const folderContents = await electronWindow?.readDirectoryContents(
          pathToValidate
        );
        const verifiedHash = await electronWindow?.checkHashedValue(
          pathToValidate,
          appInfo.app.safeName?.[0],
          String(appInfo.app.version)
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
        if (!canceled) {
          await animation;
          electronWindow?.openBrowserView({
            type: "app",
            url: `${path}/index.html`,
            viewBounds: createAppViewBoundaries(appRemoteBodyId)
          });
        }
      } catch (error) {
        addError(
          `We couldn’t load ${appInfo.app.name}. It may have an unexpected bundle type.`
        );
      }
    };

    if (path) {
      validatePath().catch(e => console.error(e));
      electronWindow?.DidFinishLoadChannel.setListener(() => {
        setLoading(false);
      });
      electronWindow?.DidFailLoadChannel.setListener((error: unknown[]) => {
        const [[errorMessage]] = error as [string[], string];
        addError(errorMessage);
      });
    }
    return () => {
      electronWindow?.DidFinishLoadChannel.removeListener();
      electronWindow?.DidFailLoadChannel.removeListener();
      canceled = true;
      controls.stop();
    };
  }, [path, appInfo, addError, retryToggle, controls]);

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
    electronWindow.setVisibleBrowserView(true);
    setAppToUninstall(undefined);
  };
  const onUninstall = () => {
    setAppToUninstall(undefined);
    electronWindow.closeBrowserView();
    history.push("app-view");
  };

  return (
    <>
      {appToUninstall ? (
        <Uninstall
          appToUninstall={appToUninstall}
          onCancel={onCancelUninstall}
          onUninstall={onUninstall}
        />
      ) : (
        <motion.div
          className="sk-app-remote"
          initial={{
            flex: 0,
            y: position?.y || 0
          }}
          animate={controls}
        >
          <SidekickAppHeader
            onClose={() => handleClose()}
            headerInfo={appInfo}
            onRemove={() => uninstall(appInfo.app)}
          />
          <AppDeveloperBody identifier={appRemoteBodyId} isLoading={loading} />
        </motion.div>
      )}
    </>
  );
};
