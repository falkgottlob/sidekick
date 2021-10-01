import React, { useEffect } from "react";

import { SidekickAppHeader } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import {
  BROWSER_VIEW_DEV_BOUNDARIES,
  BROWSER_VIEW_AUTO_RESIZE
} from "@app/screens/AppLaunch/constants";
import { useHistory, useLocation } from "react-router-dom";
import { AppInfo } from "@commure/sidekick-utils";

interface ExpectedLocationObject {
  state: {
    path: string;
    appInfo: AppInfo;
  };
}
export const SidekickApp = () => {
  const history = useHistory();
  const location = useLocation<ExpectedLocationObject>();
  // @ts-ignore: path does not exist on ExpectedLocationObject
  const { path, appInfo } = location.state;

  useEffect(() => {
    if (path) {
      window.electron?.ipcRendererInvoke("openBrowserView", `${path}`, {
        boundaries: BROWSER_VIEW_DEV_BOUNDARIES,
        enableDevTools: true,
        autoResize: BROWSER_VIEW_AUTO_RESIZE
      });
    }
  }, []);
  const handleClose = async () => {
    window.electron?.closeBrowserView("developerView");
    history.push("/app-view");
  };

  return (
    <>
      <SidekickAppHeader onClose={() => handleClose()} headerInfo={appInfo} />
      <AppDeveloperBody />;
    </>
  );
};
