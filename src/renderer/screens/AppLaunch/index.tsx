import React, { useEffect, useRef, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import { ansiCodesRegex } from "@/renderer/static";
import { AppDeveloperMenu } from "@/renderer/components/AppDeveloperMenu";
import { AppDeveloperBody } from "@/renderer/components/AppDeveloperBody";
import { AppInfo } from "@/renderer/types";
import {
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
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState<boolean | undefined>(undefined);
  const [serverPID, setServerPID] = useState<string | undefined>();
  const [appInfo, setAppInfo] = useState<AppInfo | undefined>();
  const isServerUp = useRef<boolean>(false);

  if (!paths || (Array.isArray(paths) && !paths.length)) {
    // TODO: add error in case of folder not selected (local app)
    return <></>;
  }

  useEffect(() => {
    onFolderSelected(paths);
  }, []);

  useEffect(() => {
    window.electron?.receiveMessage(
      "dev-server-up",
      ([[log]]: [string[], string]) => {
        setLoading(!isServerUp.current);
        if (log) {
          console.log(log);
          if (!isServerUp.current && log.includes("localhost")) {
            const strippedAnsi = log.replace(ansiCodesRegex, "");
            const [portFound] = LOCAL_HOST_PORT_REGEX.exec(strippedAnsi) ?? [];
            isServerUp.current = true;
            loadServedPage(portFound);
            setLoading(!isServerUp.current);
          }
        }
      }
    );
  }, []);

  const loadServedPage = (port: string) => {
    if (!port) {
      setMessage(PORT_ERROR);
      return;
    }
    setServerPID(
      window.electron?.ipcRendererInvoke(
        "open-browser-view",
        `http://localhost:${port}`,
        {
          boundaries: {
            x: 16,
            y: 150,
            width: window.outerWidth - 32,
            height: window.innerHeight - 168
          },
          enableDevTools: true
        }
      )
    );
  };

  const validateProject = (files: string[]) => {
    return files.includes("package.json") && files.includes("vite.config.ts");
  };

  const validateDependenciesInstalled = (files: string[]) => {
    return files.includes("node_modules");
  };

  const startServer = (path: string) => {
    window.electron?.ipcRendererInvoke("start-local-server", "yarn", ["dev"], {
      cwd: path
    });
  };

  const readSidekickInfo = async (path: string) => {
    const folderInfo = await window.electron?.ipcRendererInvoke(
      "read-directory-stat",
      path
    );
    const folderBirthtime = [new Date(folderInfo.birthtime)].map(date =>
      new Intl.DateTimeFormat("en-US").format(date)
    );
    const file = await window.electron?.ipcRendererInvoke(
      "read-file",
      path,
      "sidekick.json"
    );
    try {
      setAppInfo({ ...JSON.parse(file), createdOn: folderBirthtime });
    } catch (e) {
      setMessage(SIDEKICK_FILE_PARSE_ERROR);
    }
  };

  const onFolderSelected = async (paths: string[]) => {
    const [path] = paths;
    if (path) {
      const folderContents = await window.electron?.ipcRendererInvoke(
        "read-directory-contents",
        path
      );
      if (validateProject(folderContents)) {
        if (validateDependenciesInstalled(folderContents)) {
          readSidekickInfo(path);
          startServer(path);
        } else {
          setMessage(INSTALL_DEPS_ERROR);
        }
      } else {
        setMessage(PROJECT_ERROR);
      }
    } else {
      setMessage(ERROR_FOLDER);
    }
  };

  const handleClose = () => {
    if (!serverPID) return;
    window.electron?.ipcRendererInvoke("close-dev-tools-dev-app");
    window.electron?.closeBrowserView("developer-view");
    if (window.electron?.ipcRendererInvoke("kill-dev-server")) {
      isServerUp.current = false;
      history.push("/app-view");
    }
  };

  const handleOpenDevTools = () => {
    if (!serverPID) return;
    window.electron?.ipcRendererInvoke("open-dev-tools-dev-app");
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
        hideRuntimeActions={loading === undefined || loading || !!message}
      />
      <AppDeveloperBody
        message="running server..."
        isLoading={loading === undefined || loading}
      />
    </>
  );
};
