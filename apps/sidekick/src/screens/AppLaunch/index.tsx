import React, { useCallback, useEffect, useRef, useState } from "react";

import { ErrorAlert } from "@app/components";
import { AppDeveloperBody } from "@app/components/AppDeveloperBody";
import { AppDeveloperMenu } from "@app/components/AppDeveloperMenu";
import {
  APP_TRANSITION,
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

import { createAppViewBoundaries, readSidekickInfo } from "../helpers";

const electronWindow = window?.electron;

export const AppLaunch: React.FC = () => {
  const store = useStore();
  const { state: { paths, position } = { paths: store?.localApps?.[0].path } } =
    useLocation<{ paths: string[]; position: DOMRect }>();
  const history = useHistory();
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState<boolean | undefined>(undefined);
  const [appInfo, setAppInfo] = useState<AppInfo | undefined>();
  const [retryToggle, setRetryToggle] = useState<boolean>(false);
  const isServerUp = useRef<boolean>(false);
  const appLocalBodyId = "sk-app-local-body";

  const loadServedPage = useCallback((port: string) => {
    if (!port) {
      addError(PORT_ERROR);
      return;
    }

    electronWindow?.openBrowserView({
      type: "app",
      url: `http://localhost:${port}`,
      devTools: true,
      viewBounds: createAppViewBoundaries(appLocalBodyId)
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

  function hasErrorMessage(e: unknown): e is { errorMessage: unknown } {
    return typeof e === "object" && e !== null && "errorMessage" in e;
  }

  const processSidekickInfo = useCallback(async (path: string) => {
    try {
      const sidekickInfo = await readSidekickInfo(path);
      setAppInfo(sidekickInfo);
    } catch (e) {
      addError(SIDEKICK_FILE_PARSE_ERROR);
      console.error(hasErrorMessage(e) && e.errorMessage);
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
      const folderContents = await electronWindow?.readDirectoryContents(path);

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
    setTimeout(() => {
      const bounds = createAppViewBoundaries(appLocalBodyId);
      if (bounds) {
        electronWindow?.setBoundsBrowserView(bounds);
      }
    }, 100);
  }, [store?.isOffline, store?.execOfflineAction]);

  useEffect(() => {
    if (paths) {
      onFolderSelected(paths).catch(e => console.error(e));
      electronWindow?.DevServerUpChannel.setListener(log => {
        setLoading(!isServerUp.current);
        if (log) preloadPage(log);
      });
    }

    // This is the component cleanup.
    return () => {
      if (isServerUp.current) {
        electronWindow?.closeDevToolsBrowserView();
        electronWindow?.closeBrowserView();
      }
      electronWindow?.killDevServer().then(() => (isServerUp.current = false));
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
    electronWindow?.startLocalServer(["npm", "run", "dev"], {
      cwd: path
    });
  };

  const handleClose = async () => {
    history.push("/home");
  };

  const handleOpenDevTools = () => {
    if (!isServerUp.current) return;
    electronWindow?.openDevToolsBrowserView();
  };

  const handleReload = () => {
    electronWindow?.reloadBrowserView();
  };

  const handleTryAgain = () => {
    setLoading(true);
    setErrorMessage("");
    setRetryToggle(!retryToggle);
  };

  const handleCancel = () => {
    setErrorMessage("");
    history.push("/home");
  };

  if (errorMessage) {
    return (
      <ErrorAlert
        errorMessage={errorMessage}
        handleTryAgain={handleTryAgain}
        handleCancel={handleCancel}
        isOffline={store?.isOffline}
      />
    );
  }
  return (
    <motion.div
      className="sk-app-local"
      initial={{
        flex: 0,
        y: position?.y || 0
      }}
      animate={{
        flex: 1,
        y: 0,
        transition: APP_TRANSITION
      }}
    >
      <AppDeveloperMenu
        headerInfo={appInfo}
        onClose={handleClose}
        onReload={handleReload}
        onOpenDevTools={handleOpenDevTools}
        hideRuntimeActions={loading === undefined || loading || !!errorMessage}
      />
      <AppDeveloperBody
        identifier={appLocalBodyId}
        isLoading={loading === undefined || loading}
      />
    </motion.div>
  );
};
