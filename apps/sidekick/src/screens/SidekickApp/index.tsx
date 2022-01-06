import React, { useState, useEffect, useCallback } from "react";

import { ErrorAlert, SidekickAppHeader } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import {
  APP_TRANSITION,
  PROJECT_ERROR
} from "@app/screens/AppLaunch/constants";
import { useStore } from "@app/StoreContext";
import { OpenChannelApps } from "@commure/sidekick-utils";
import { motion, useAnimation } from "framer-motion";
import { useHistory, useParams } from "react-router-dom";

import { createAppViewBoundaries } from "../helpers";

const electronWindow = window?.electron;

const checkFolderContents = (folder: string[]) => {
  const mandatoryFiles = ["index.html", "sidekick.json"];
  return mandatoryFiles.every(file => folder.includes(file));
};

export const SidekickApp: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const { appId, position } = useParams<{ appId: string; position: string }>();

  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const [retryToggle, setRetryToggle] = useState<boolean>(false);
  const [appDetails, setAppDetails] = useState<OpenChannelApps>();
  const appRemoteBodyId = "sk-app-remote-body";

  const addError = useCallback(
    (error: string) => {
      setErrorMessage(error);
      setLoading(false);
      electronWindow?.closeBrowserView();
    },
    [setErrorMessage, setLoading]
  );

  useEffect(() => {
    setTimeout(() => {
      const bounds = createAppViewBoundaries(appRemoteBodyId);
      if (bounds) {
        electronWindow?.setBoundsBrowserView(bounds);
      }
    }, 100);
  }, [store?.isOffline, store?.execOfflineAction]);

  const controls = useAnimation();

  const validatePath = useCallback(
    async (path: string, appDetails: OpenChannelApps) => {
      let canceled = false;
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
          appDetails.safeName?.[0],
          String(appDetails.version)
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
          setErrorMessage("");
        }
      } catch (error) {
        addError(
          `We couldn’t load ${appDetails.name}. It may have an unexpected bundle type.`
        );
      }
      return () => {
        canceled = true;
      };
    },
    [addError, controls]
  );

  useEffect(() => {
    (async () => {
      const [installedApp] =
        store?.installedApps?.filter(apps => apps.appId === appId) || [];

      setAppDetails(installedApp);

      const savedInstalled = store?.installLocations || {};

      const pathToInstalledApp = savedInstalled[appId]?.location;

      if (pathToInstalledApp) {
        validatePath(pathToInstalledApp, installedApp).catch(e =>
          console.error(e)
        );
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
        controls.stop();
      };
    })();
  }, [appId, store]);

  const handleClose = async () => {
    electronWindow?.closeBrowserView();
    if (errorMessage) {
      setErrorMessage("");
    }
    history.push("/home");
  };

  const handleTryAgain = () => {
    if (store?.isOffline) {
      return;
    }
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
        isOffline={store?.isOffline}
      />
    );
  }

  return (
    <motion.div
      className="sk-app-remote"
      initial={{
        flex: 0,
        y: position || 0
      }}
      animate={controls}
    >
      {appDetails && (
        <SidekickAppHeader
          onClose={() => handleClose()}
          appInfo={appDetails}
          displayAbout
        />
      )}
      <AppDeveloperBody identifier={appRemoteBodyId} isLoading={loading} />
    </motion.div>
  );
};
