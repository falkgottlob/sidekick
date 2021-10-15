import React, { useCallback, useEffect, useRef, useState } from "react";

import { ErrorBoundary } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import { AppDeveloperMenu } from "@app/components/AppDeveloperMenu";
import {
  BROWSER_VIEW_AUTO_RESIZE,
  BROWSER_VIEW_DEV_BOUNDARIES,
  ERROR_FOLDER,
  INSTALL_DEPS_ERROR,
  LOCAL_HOST_PORT_REGEX,
  PORT_ERROR,
  PROJECT_ERROR,
  SIDEKICK_FILE_PARSE_ERROR
} from "@app/screens/AppLaunch/constants";
import { ANSI_CODES_REGEX } from "@app/static";
import { useStore } from "@app/StoreContext";
import { AppInfo } from "@commure/sidekick-utils";
import { useHistory, useLocation } from "react-router-dom";

import { createBrowserViewBoundaries, readSidekickInfo } from "../helpers";

export const AppLaunch: React.FC = () => {
  const store = useStore();
  const { state: { paths } = { paths: store?.localApps[0].path } } =
    useLocation<{ paths: string[] }>();
  const history = useHistory();
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState<boolean | undefined>(undefined);
  const [appInfo, setAppInfo] = useState<AppInfo | undefined>();
  const isServerUp = useRef<boolean>(false);

  const loadServedPage = useCallback((port: string) => {
    if (!port) {
      addError(PORT_ERROR);
      return;
    }
    window.electron?.ipcRendererInvoke(
      "openBrowserView",
      `http://localhost:${port}`,
      {
        boundaries: createBrowserViewBoundaries(BROWSER_VIEW_DEV_BOUNDARIES),
        enableDevTools: true,
        autoResize: BROWSER_VIEW_AUTO_RESIZE
      }
    );
  }, []);

  const preloadPage = useCallback(
    (log: string) => {
      console.log(`Sidekick log dev server info: ${log}`);
      if (!isServerUp.current && log.includes("localhost")) {
        const strippedAnsi = log.replace(ANSI_CODES_REGEX, "");
        const [portFound] = LOCAL_HOST_PORT_REGEX.exec(strippedAnsi) ?? [];
        isServerUp.current = true;
        loadServedPage(portFound);
        setLoading(!isServerUp.current);
      }
    },
    [loadServedPage]
  );

  const processSidekickInfo = useCallback(async (path: string) => {
    try {
      const sidekickInfo = await readSidekickInfo(path);
      setAppInfo(sidekickInfo);
    } catch (e) {
      addError(SIDEKICK_FILE_PARSE_ERROR);
      console.error(e.errorMessage);
      return false;
    }
    return true;
  }, []);

  const onFolderSelected = useCallback(
    async (paths: string[]) => {
      const [path] = paths;
      if (!path) {
        addError(ERROR_FOLDER);
        return;
      }
      const folderContents = await window.electron?.ipcRendererInvoke(
        "readDirectoryContents",
        path
      );

      if (!validateProject(folderContents)) {
        addError(PROJECT_ERROR);
        return;
      }

      if (!validateDependenciesInstalled(folderContents)) {
        addError(INSTALL_DEPS_ERROR);
        return;
      }
      if (!(await processSidekickInfo(path))) return;
      startServer(path);
    },
    [processSidekickInfo]
  );

  useEffect(() => {
    if (paths) {
      onFolderSelected(paths).catch(e => console.error(e));
      window.electron?.receiveMessage("devServerUp", (log: unknown) => {
        const [[logMessage]] = log as [string[], string];
        setLoading(!isServerUp.current);
        if (logMessage) preloadPage(logMessage);
      });
    }

    // This is the component cleanup.
    return () => {
      if (isServerUp.current) {
        window.electron?.ipcRendererInvoke("closeDevToolsDevApp");
        window.electron?.closeBrowserView("developerView");
      }
      window.electron
        ?.ipcRendererInvoke("killDevServer")
        .then(() => (isServerUp.current = false));
    };
  }, [onFolderSelected, paths, preloadPage]);

  const addError = (error: string) => {
    setErrorMessage(error);
    setLoading(false);
  };

  const validateProject = (files: string[]) => {
    const mandatoryFiles = ["package.json", "vite.config.ts", "sidekick.json"];
    return mandatoryFiles.every(file => files.includes(file));
  };

  const validateDependenciesInstalled = (files: string[]) => {
    return files.includes("node_modules");
  };

  const startServer = (path: string) => {
    window.electron?.ipcRendererInvoke(
      "startLocalServer",
      ["npm", "run", "dev"],
      {
        cwd: path
      }
    );
  };

  const handleClose = async () => {
    history.push("/app-view");
  };

  const handleOpenDevTools = () => {
    if (!isServerUp.current) return;
    window.electron?.ipcRendererInvoke("openDevToolsDevApp");
  };

  const handleReload = () => {
    window.electron?.ipcRendererInvoke("reloadBrowserView");
  };

  const handleCancel = () => {
    setErrorMessage("");
    history.push({ pathname: "/" });
  };

  if (errorMessage) {
    return (
      <ErrorBoundary errorMessage={errorMessage} handleCancel={handleCancel} />
    );
  }
  return (
    <>
      <AppDeveloperMenu
        headerInfo={appInfo}
        onClose={handleClose}
        onReload={handleReload}
        onOpenDevTools={handleOpenDevTools}
        hideRuntimeActions={loading === undefined || loading || !!errorMessage}
      />
      <AppDeveloperBody isLoading={loading === undefined || loading} />
    </>
  );
};
