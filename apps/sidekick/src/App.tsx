import React, { useState, useEffect } from "react";

import { PrivateRoute, TitleBar } from "@app/components";
import {
  Home,
  Login,
  Settings,
  SidekickApp,
  AppLaunch,
  AboutApp,
  UninstallApp
} from "@app/screens";
import { UserRole } from "@commure/sidekick-utils";
import { AnimatePresence } from "framer-motion";
import { HashRouter as Router, Route, Switch } from "react-router-dom";

import { StoreProvider } from "./StoreContext";

import "./styles/all.scss";

export const App: React.FC = () => {
  const [platform, setPlatform] = useState<string | undefined>();
  const [[hidden, instant], setHidden] = useState([true, false]);
  useEffect(() => {
    // Platform
    window.electron
      ?.getPlatform()
      .then(response => {
        setPlatform(response);
      })
      .catch(e => console.error(e));

    // Hidden state
    window.electron.electronToReact<[boolean, boolean]>(
      "setHidden",
      ([hidden, instant]) => setHidden([hidden, instant])
    );

    window.electron
      .ipcRendererInvoke("getHidden")
      .then(hidden => setHidden([hidden, false]));
  }, []);

  const isWindows = platform !== "darwin" && platform?.includes("win");

  const baseClassNames = [
    "sidekick-body",
    hidden && "sidekick-body-hidden",
    instant && "sidekick-instant-transistion",
    isWindows && "is-windows"
  ]
    .filter(name => Boolean(name)) // Remove falsy values
    .join(" ");

  return (
    <div className={baseClassNames}>
      <StoreProvider>
        <Router>
          <TitleBar />
          <Route
            render={({ location }) => (
              <AnimatePresence initial={false} exitBeforeEnter>
                <Switch location={location} key={location.pathname}>
                  <Route path="/app-view" component={Home} />
                  <Route path="/app/:appId" exact component={SidekickApp} />
                  <Route path="/app/:appId/about" exact component={AboutApp} />
                  <Route
                    path="/app/:appId/uninstall"
                    exact
                    component={UninstallApp}
                  />
                  <Route path="/settings" component={Settings} />
                  <PrivateRoute
                    path="/app-launch"
                    roles={[UserRole.DEVELOPER]}
                    component={AppLaunch}
                  />
                  <Route path="/" component={Login} />
                </Switch>
              </AnimatePresence>
            )}
          />
        </Router>
      </StoreProvider>
    </div>
  );
};
