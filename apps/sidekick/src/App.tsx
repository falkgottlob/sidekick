import React, { useState, useEffect } from "react";

import { PrivateRoute, TitleBar } from "@app/components";
import {
  Home,
  Login,
  Settings,
  SidekickApp,
  AppLaunch,
  Uninstall
} from "@app/screens";
import { UserRole } from "@commure/sidekick-utils";
import { HashRouter as Router, Route, Switch } from "react-router-dom";

import { StoreProvider } from "./StoreContext";

import "./styles/all.scss";

export const App: React.FC = () => {
  const [platform, setPlatform] = useState<string | undefined>();

  useEffect(() => {
    window.electron
      ?.getPlatform()
      .then(response => {
        setPlatform(response);
      })
      .catch(e => console.error(e));
  }, []);

  const isWindows = platform !== "darwin" && platform?.includes("win");

  return (
    <div className={`sidekick-body ${isWindows ? "is-windows" : ""}`}>
      <StoreProvider>
        <Router>
          <Route component={TitleBar} />
          <Switch>
            <Route path="/app-view" component={Home} />
            <Route path="/settings" component={Settings} />
            <PrivateRoute
              path="/app-launch"
              roles={[UserRole.DEVELOPER]}
              component={AppLaunch}
            />
            <PrivateRoute
              path="/uninstall"
              roles={[UserRole.DEVELOPER]}
              component={Uninstall}
            />
            <Route path="/sidekick-app" component={SidekickApp} />
            <Route path="/" component={Login} />
          </Switch>
        </Router>
      </StoreProvider>
    </div>
  );
};
