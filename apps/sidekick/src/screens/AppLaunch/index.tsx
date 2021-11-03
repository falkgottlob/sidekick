import React, { useCallback, useEffect, useRef, useState } from "react";

import { ErrorAlert } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import { AppDeveloperMenu } from "@app/components/AppDeveloperMenu";
import {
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
import { motion } from "framer-motion";
import { useHistory, useLocation } from "react-router-dom";

import { readSidekickInfo } from "../helpers";

const transition = { duration: 0.5, ease: [0.6, 0.01, -0.05, 0.9] };

export const AppLaunch: React.FC = () => {
  const store = useStore();
  const { state: { paths, position } = { paths: store?.localApps[0].path } } =
    useLocation<{ paths: string[]; position: DOMRect }>();
  const history = useHistory();
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState<boolean | undefined>(undefined);
  const [appInfo, setAppInfo] = useState<AppInfo | undefined>();
  const [retryToggle, setRetryToggle] = useState<boolean>(false);
  const isServerUp = useRef<boolean>(false);

  const loadServedPage = useCallback((port: string) => {
    if (!port) {
      addError(PORT_ERROR);
      return;
    }

    window.electron.openBrowserView({
      type: "app",
      url: `http://localhost:${port}`,
      devTools: true
    });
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
        window.electron?.closeDevToolsBrowserView();
        window.electron?.closeBrowserView();
      }
      window.electron
        ?.ipcRendererInvoke("killDevServer")
        .then(() => (isServerUp.current = false));
    };
  }, [onFolderSelected, paths, preloadPage, retryToggle]);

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
    window.electron?.openDevToolsBrowserView();
  };

  const handleReload = () => {
    window.electron?.reloadBrowserView();
  };

  const handleTryAgain = () => {
    setLoading(true);
    setErrorMessage("");
    setRetryToggle(!retryToggle);
  };

  const handleCancel = () => {
    setErrorMessage("");
    history.push({ pathname: "/" });
  };

  if (errorMessage) {
    return (
      <ErrorAlert
        errorMessage={errorMessage}
        handleTryAgain={handleTryAgain}
        handleCancel={handleCancel}
      />
    );
  }
  return (
    <motion.div
      className="app-developer"
      initial={{
        height: 99,
        y: position?.y || 0
      }}
      animate={{
        height: "calc(100vh - 48px)",
        y: 0,
        transition
      }}
    >
      <AppDeveloperMenu
        headerInfo={appInfo}
        onClose={handleClose}
        onReload={handleReload}
        onOpenDevTools={handleOpenDevTools}
        hideRuntimeActions={loading === undefined || loading || !!errorMessage}
      />
      <AppDeveloperBody isLoading={loading === undefined || loading} />
    </motion.div>
  );
};
