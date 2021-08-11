import React, { useEffect, useRef, useState } from "react";
import { useHistory, useLocation } from "react-router-dom";
import AppDeveloperMenu from "@/renderer/screens/AppLaunch/AppDeveloperMenu";

const ERROR_FOLDER = "Please select a valid folder";
const PROJECT_ERROR = "Please select a valid project";
const INSTALL_DEPS_ERROR =
  "Please install the project dependencies using 'yarn install'";

const AppLaunch: React.FC = () => {
  const {
    state: { paths }
  } = useLocation<{ paths: string[] }>();
  const history = useHistory();
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [serverPID, setServerPID] = useState<string | undefined>();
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
      (data: [string[], string]) => {
        const [[log]] = data;
        setLoading(!isServerUp.current);
        if (log) {
          console.log(log);
          if (!isServerUp.current && log.includes("localhost")) {
            isServerUp.current = true;
            loadServedPage();
            setLoading(!isServerUp.current);
          }
        }
      }
    );
  }, []);

  const loadServedPage = () => {
    setServerPID(
      window.electron?.ipcRendererInvoke(
        "open-browser-view",
        "http://localhost:3000",
        {
          x: 0,
          y: 59,
          width: window.outerWidth,
          height: window.innerHeight - 59
        },
        true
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

  const onFolderSelected = async (paths: string[]) => {
    const [path] = paths;
    if (path) {
      const folderContents = await window.electron?.ipcRendererInvoke(
        "read-directory-contents",
        path
      );
      if (validateProject(folderContents)) {
        if (validateDependenciesInstalled(folderContents)) {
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
      {loading ? (
        <p>running server...</p>
      ) : (
        <AppDeveloperMenu
          onClose={handleClose}
          onReload={handleReload}
          onOpenDevTools={handleOpenDevTools}
        />
      )}
    </>
  );
};

export default AppLaunch;
