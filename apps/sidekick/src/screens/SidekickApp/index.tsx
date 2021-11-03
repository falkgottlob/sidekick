import React, { useState, useEffect } from "react";

import { ErrorAlert, SidekickAppHeader, Uninstall } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import {
  BROWSER_VIEW_DEV_BOUNDARIES,
  BROWSER_VIEW_AUTO_RESIZE,
  PROJECT_ERROR
} from "@app/screens/AppLaunch/constants";
import {
  ExpectedLocationState,
  OpenChannelApps
} from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

import { createBrowserViewBoundaries } from "../helpers";

const electronWindow = window?.electron;

export const SidekickApp: React.FC = () => {
  const history = useHistory();
  const location = useLocation<ExpectedLocationState>();
  const { path, appInfo } = location.state;
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [appToUninstall, setAppToUninstall] = useState<
    OpenChannelApps | undefined
  >(undefined);

  const launchBrowserView = (path: string) => {
    electronWindow?.ipcRendererInvoke("openBrowserView", path, {
      boundaries: createBrowserViewBoundaries(BROWSER_VIEW_DEV_BOUNDARIES),
      enableDevTools: false,
      autoResize: BROWSER_VIEW_AUTO_RESIZE
    });
  };
  const checkFolderContents = (folder: string[]) => {
    const mandatoryFiles = ["index.html", "sidekick.json"];
    return mandatoryFiles.every(file => folder.includes(file));
  };

  const addError = (error: string) => {
    setErrorMessage(error);
    setLoading(false);
  };

  const validatePath = async (path: string) => {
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
      if (verifiedHash.status !== 200) {
        addError(
          `Verification Erorr: ${verifiedHash.status}. Please check your network connection, refresh the page and try again. If the issue persists check in with the Sidekick team to report the error.`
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
      addError(`This app may have an unexpected bundle type: ${error}`);
    }
  };

  const uninstall = (appToUninstall: OpenChannelApps) => {
    electronWindow.toggleBrowserView("remove");
    setAppToUninstall(appToUninstall);
  };

  useEffect(() => {
    if (path) {
      validatePath(path).catch(e => console.error(e));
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
  }, [path]);

  const handleClose = async () => {
    electronWindow?.closeBrowserView("developerView");
    if (errorMessage) {
      setErrorMessage("");
    }
    history.push("/app-view");
  };

  if (errorMessage) {
    return (
      <ErrorAlert
        errorMessage={errorMessage || ""}
        handleTryAgain={handleClose}
      />
    );
  }

  const onCancelUninstall = () => {
    electronWindow.toggleBrowserView("appView");
    setAppToUninstall(undefined);
  };
  const onUninstall = () => {
    setAppToUninstall(undefined);
    electronWindow.closeBrowserView("developerView");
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
        <>
          <SidekickAppHeader
            onClose={() => handleClose()}
            headerInfo={appInfo}
            onRemove={() => uninstall(appInfo.app)}
          />
          <AppDeveloperBody isLoading={loading} />
        </>
      )}
    </>
  );
};
