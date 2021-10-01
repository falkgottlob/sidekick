import React, { useEffect } from "react";
import { useHistory, useLocation } from "react-router-dom";
import {
  BROWSER_VIEW_DEV_BOUNDARIES,
  BROWSER_VIEW_AUTO_RESIZE
} from "@app/screens/AppLaunch/constants";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";

interface ExpectedLocationObject {
  state: {
    path: string;
  };
}
export const SidekickApp = () => {
  const location = useLocation<ExpectedLocationObject>();
  console.log("SidekickApp -> path", location);
  const { path } = location.state;
  console.log("SidekickApp -> path", path);
  useEffect(() => {
    if (path) {
      window.electron?.ipcRendererInvoke("openBrowserView", `${path}`, {
        boundaries: BROWSER_VIEW_DEV_BOUNDARIES,
        enableDevTools: true,
        autoResize: BROWSER_VIEW_AUTO_RESIZE
      });
    }
  }, []);
  return <AppDeveloperBody />;
};
