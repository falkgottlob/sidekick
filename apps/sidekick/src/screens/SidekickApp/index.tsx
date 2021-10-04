import React, { useState, useEffect } from "react";

import { ErrorBoundary, SidekickAppHeader } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import {
  BROWSER_VIEW_DEV_BOUNDARIES,
  BROWSER_VIEW_AUTO_RESIZE
} from "@app/screens/AppLaunch/constants";
import { AppInfo } from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

interface ExpectedLocationState {
  path: string;
  appInfo: AppInfo;
}
const E = window.electron;
export const SidekickApp: React.FC = () => {
  const history = useHistory();
  const location = useLocation<ExpectedLocationState>();
  const { path, appInfo } = location.state;
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();

  useEffect(() => {
    if (path) {
      E.ipcRendererInvoke("openBrowserView", path, {
        boundaries: BROWSER_VIEW_DEV_BOUNDARIES,
        enableDevTools: true,
        autoResize: BROWSER_VIEW_AUTO_RESIZE
      });
      E.receiveMessage("did-finish-load", () => {
        setLoading(false);
      });
      E.receiveMessage("did-fail-load", (error: unknown[]) => {
        const [[errorMessage]] = error as [string[], string];
        setErrorMessage(`${errorMessage}`);
      });
    }
  }, [path]);
  const handleClose = async () => {
    E.closeBrowserView("developerView");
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
      <AppDeveloperBody isLoading={loading} />;
    </>
  );
};
