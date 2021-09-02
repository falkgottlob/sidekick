import React, { useCallback, useEffect, useRef, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { ansiCodesRegex } from "@app/static";
import { AppDeveloperMenu } from "@app/components/AppDeveloperMenu";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import { ErrorBoundary } from "@app/components";
import { AppInfo } from "@sidekick/sidekick-utils";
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
import { readSidekickInfo } from "../helpers";
import { useStore } from "../../storeContext";

export const AppLaunch: React.FC = () => {
  const location = useLocation<{ paths: string[] }>();
  const pathsFromLocation = location.state?.paths;
  const [updatedPaths, setPaths] = useState<string[]>(pathsFromLocation);
  const history = useHistory();
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState<boolean | undefined>(undefined);
  const [appInfo, setAppInfo] = useState<AppInfo | undefined>();
  const isServerUp = useRef<boolean>(false);
  const store = useStore();

  useEffect(() => {
    if (!pathsFromLocation) {
      const currentApp = store?.localApps;
      if (currentApp) {
        setPaths(currentApp[0].path);
      }
    }
  }, []);

  const loadServedPage = useCallback((port: string) => {
    if (!port) {
      addError(PORT_ERROR);
      return;
    }
    window.electron?.ipcRendererInvoke(
      "openBrowserView",
      `http://localhost:${port}`,
      {
        boundaries: BROWSER_VIEW_DEV_BOUNDARIES,
        enableDevTools: true,
        autoResize: BROWSER_VIEW_AUTO_RESIZE
      }
    );
  }, []);

  const preloadPage = useCallback(
    (log: string) => {
      console.log(`Sidekick log dev server info: ${log}`);
      if (!isServerUp.current && log.includes("localhost")) {
        const strippedAnsi = log.replace(ansiCodesRegex, "");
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
    if (updatedPaths) {
      onFolderSelected(updatedPaths).catch(e => console.error(e));
      window.electron?.receiveMessage("devServerUp", (log: unknown) => {
        const [[logMessage]] = log as [string[], string];
        setLoading(!isServerUp.current);
        if (logMessage) preloadPage(logMessage);
      });
    }
  }, [onFolderSelected, updatedPaths, preloadPage]);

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
    window.electron?.ipcRendererInvoke("startLocalServer", "yarn", ["dev"], {
      cwd: path
    });
  };

  const handleClose = async () => {
    if (isServerUp.current) {
      window.electron?.ipcRendererInvoke("closeDevToolsDevApp");
      window.electron?.closeBrowserView("developerView");
      if (await window.electron?.ipcRendererInvoke("killDevServer")) {
        isServerUp.current = false;
        history.push("/app-view");
        return;
      }
    }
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
