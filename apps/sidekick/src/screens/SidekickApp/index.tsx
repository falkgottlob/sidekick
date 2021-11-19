import React, { useState, useEffect, useCallback } from "react";

import { ErrorAlert, SidekickAppHeader } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import {
  APP_TRANSITION,
  PROJECT_ERROR
} from "@app/screens/AppLaunch/constants";
import { useStore } from "@app/StoreContext";
import {
  ExpectedLocationState,
  OpenChannelApps
  //SidekickAppInfo
} from "@commure/sidekick-utils";
import { motion } from "framer-motion";
import { useHistory, useLocation, useParams } from "react-router-dom";

import { createAppViewBoundaries } from "../helpers";

const electronWindow = window?.electron;

const checkFolderContents = (folder: string[]) => {
  const mandatoryFiles = ["index.html", "sidekick.json"];
  return mandatoryFiles.every(file => folder.includes(file));
};

export const SidekickApp: React.FC = () => {
  const store = useStore();
  const history = useHistory();
  const { appId } = useParams<{ appId: string }>();

  const location = useLocation<ExpectedLocationState>();

  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const [retryToggle, setRetryToggle] = useState<boolean>(false);
  const [appDetails, setAppDetails] = useState<OpenChannelApps>();
  const appRemoteBodyId = "sk-app-remote-body";

  const addError = useCallback(
    (error: string) => {
      setErrorMessage(error);
      setLoading(false);
    },
    [setErrorMessage, setLoading]
  );

  useEffect(() => {
    const bounds = createAppViewBoundaries(appRemoteBodyId);
    if (bounds) {
      electronWindow?.setBoundsBrowserView(bounds);
    }
  }, [store?.isOffline, store?.execOfflineAction]);

  const validatePath = useCallback(
    async (path: string, appDetails: OpenChannelApps) => {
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
        electronWindow?.openBrowserView({
          type: "app",
          url: `${path}/index.html`,
          viewBounds: createAppViewBoundaries(appRemoteBodyId)
        });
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
        store?.installedApps?.filter(apps => apps.appId === appId) || [];

      setAppDetails(installedApp);

      const savedInstalled = store?.installLocations || {};
      const pathToInstalledApp = savedInstalled[appId].location;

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
      };
      /* 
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
    };
  }, [path, appInfo, addError, retryToggle]);
      */
    })();
  }, [store, validatePath, appId, addError, retryToggle]);

  const handleClose = async () => {
    electronWindow?.closeBrowserView();
    if (errorMessage) {
      setErrorMessage("");
    }
    history.push("/home");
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

  if (appDetails === undefined) {
    return <div>uh oh </div>;
  }

  /*   const appInfo: SidekickAppInfo = {
    app: appDetails,
    aboutApp: () => {}
  }; */
  /* 
  const onCancelUninstall = () => {
    electronWindow.setVisibleBrowserView(true);
    setAppToUninstall(undefined);
  };
  const onUninstall = () => {
    setAppToUninstall(undefined);
    electronWindow.closeBrowserView();
    history.push("app-view");
  }; */

  return (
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
        appInfo={appDetails}
        displayAbout
      />
      <AppDeveloperBody isLoading={loading} />
    </motion.div>
  );
};
