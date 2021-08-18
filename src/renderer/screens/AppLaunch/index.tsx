import React, { useEffect, useRef, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { ansiCodesRegex } from "@/renderer/static";
import { AppDeveloperMenu } from "@/renderer/components/AppDeveloperMenu";
import { AppDeveloperBody } from "@/renderer/components/AppDeveloperBody";
import { AppInfo } from "@/renderer/types";
import {
  BROWSER_VIEW_AUTO_RESIZE,
  BROWSER_VIEW_DEV_BOUNDARIES,
  ERROR_FOLDER,
  INSTALL_DEPS_ERROR,
  LOCAL_HOST_PORT_REGEX,
  PORT_ERROR,
  PROJECT_ERROR,
  SIDEKICK_FILE_PARSE_ERROR
} from "@/renderer/screens/AppLaunch/constants";

export const AppLaunch: React.FC = () => {
  const {
    state: { paths }
  } = useLocation<{ paths: string[] }>();
  const history = useHistory();
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState<boolean | undefined>(undefined);
  const [appInfo, setAppInfo] = useState<AppInfo | undefined>();
  const isServerUp = useRef<boolean>(false);

  useEffect(() => {
    onFolderSelected(paths).catch(e => console.error(e));
    window.electron?.receiveMessage("devServerUp", log => {
      const [[logMessage]] = log as [string[], string];
      setLoading(!isServerUp.current);
      if (logMessage) preloadPage(logMessage);
    });
  }, []);

  const addError = (error: string) => {
    setErrorMessage(error);
    setLoading(false);
  };

  const preloadPage = (log: string) => {
    console.log(`Sidekick log dev server info: ${log}`);
    if (!isServerUp.current && log.includes("localhost")) {
      const strippedAnsi = log.replace(ansiCodesRegex, "");
      const [portFound] = LOCAL_HOST_PORT_REGEX.exec(strippedAnsi) ?? [];
      isServerUp.current = true;
      loadServedPage(portFound);
      setLoading(!isServerUp.current);
    }
  };

  const loadServedPage = (port: string) => {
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

  const readSidekickInfo = async (path: string) => {
    const folderInfo = await window.electron?.ipcRendererInvoke(
      "readDirectoryStat",
      path
    );
    const folderBirthtime = [new Date(folderInfo.birthtime)].map(date =>
      new Intl.DateTimeFormat("en-US").format(date)
    );
    try {
      const file = await window.electron?.ipcRendererInvoke(
        "readFile",
        "sidekick.json",
        path
      );
      setAppInfo({ ...JSON.parse(file), createdOn: folderBirthtime });
    } catch (e) {
      addError(SIDEKICK_FILE_PARSE_ERROR);
      return false;
    }
    return true;
  };

  const onFolderSelected = async (paths: string[]) => {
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
    if (!(await readSidekickInfo(path))) return;
    startServer(path);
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
    window.electron?.sendEventToApps({ type: "reload" });
  };

  return (
    <>
      <AppDeveloperMenu
        headerInfo={appInfo}
        onClose={handleClose}
        onReload={handleReload}
        onOpenDevTools={handleOpenDevTools}
        hideRuntimeActions={loading === undefined || loading || !!errorMessage}
      />
      <AppDeveloperBody
        errorMessage={errorMessage}
        isLoading={loading === undefined || loading}
      />
    </>
  );
};
