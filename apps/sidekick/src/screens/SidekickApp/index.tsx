import React, { useState, useEffect } from "react";

import { ErrorBoundary, SidekickAppHeader } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import {
  BROWSER_VIEW_DEV_BOUNDARIES,
  BROWSER_VIEW_AUTO_RESIZE,
  PROJECT_ERROR
} from "@app/screens/AppLaunch/constants";
import { ExpectedLocationState } from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

import { createBrowserViewBoundaries } from "../helpers";

const E = window.electron;
export const SidekickApp: React.FC = () => {
  const history = useHistory();
  const location = useLocation<ExpectedLocationState>();
  const { path, appInfo } = location.state;
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  const launchBrowserView = (path: string) => {
    E.ipcRendererInvoke("openBrowserView", path, {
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
    const currentPlatform = await E.getPlatform().catch(e => console.error(e));
    const pathToValidate =
      currentPlatform === "darwin"
        ? path.split("file://")[1]
        : path.split("file:///")[1];
    try {
      const folderContents = await E.ipcRendererInvoke(
        "readDirectoryContents",
        pathToValidate
      );
      if (!checkFolderContents(folderContents)) {
        addError(PROJECT_ERROR);
        return;
      }
      launchBrowserView(`${path}/index.html`);
    } catch (error) {
      addError(
        `This app may have an unexpected bundle type: ${error.toString()}`
      );
    }
  };

  useEffect(() => {
    if (path) {
      validatePath(path).catch(e => console.error(e));
      E.receiveMessage("did-finish-load", () => {
        setLoading(false);
      });
      E.receiveMessage("did-fail-load", (error: unknown[]) => {
        const [[errorMessage]] = error as [string[], string];
        addError(errorMessage);
      });
    }
  }, [path]);

  const handleClose = async () => {
    E.closeBrowserView("developerView");
    if (errorMessage) {
      setErrorMessage("");
    }
    history.push("/app-view");
  };

  if (errorMessage) {
    return (
      <ErrorBoundary
        errorMessage={errorMessage || ""}
        handleCancel={handleClose}
      />
    );
  }

  return (
    <>
      <SidekickAppHeader onClose={() => handleClose()} headerInfo={appInfo} />
      <AppDeveloperBody isLoading={loading} />
    </>
  );
};
