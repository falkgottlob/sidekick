import React, { useState, useEffect } from "react";

import { OfflineAlert, PrivateRoute, TitleBar } from "@app/components";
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

import { useListener } from "./screens/helpers";
import { StoreProvider } from "./StoreContext";

import "./styles/all.scss";

export const App: React.FC = () => {
  const [platform, setPlatform] = useState<string | undefined>();
  const [[hidden, instant], setHidden] = useState([true, false]);
  const [toggleSettings, setToggleSettings] = useState(false);
  useEffect(() => {
    // Platform
    window.electron
      ?.getPlatform()
      .then(response => {
        setPlatform(response);
      })
      .catch(e => console.error(e));

    window.electron.getHidden().then(hidden => setHidden([hidden, false]));
  }, []);

  // Hidden state
  useListener(window.electron.SetHiddenChannel, (hidden, instant) =>
    setHidden([hidden, instant])
  );

  const isWindows = platform !== "darwin" && platform?.includes("win");

  const baseClassNames = [
    "sk-body",
    hidden && "sk-body--hidden",
    instant && "sk-body--instant-transition",
    isWindows && "sk-body--windows"
  ]
    .filter(name => Boolean(name)) // Remove falsy values
    .join(" ");

  const onSettingsToggle = () => {
    setToggleSettings(!toggleSettings);
    window.electron.setVisibleBrowserView(false);
  };

  const GetRouterView = () => {
    return (
      <Route
        render={({ location }) => (
          <AnimatePresence initial={false} exitBeforeEnter>
            <Switch location={location} key={location.pathname}>
              <Route path="/home" component={Home} />
              <Route path="/app/:appId/about" exact component={AboutApp} />
              <Route
                path="/app/:appId/uninstall"
                exact
                component={UninstallApp}
              />
              <Route
                path="/app/:appId/:position"
                exact
                component={SidekickApp}
              />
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
    );
  };

  return (
    <div className={baseClassNames}>
      <StoreProvider>
        <Router>
          <TitleBar
            onSettingsToggle={onSettingsToggle}
            settingsActive={toggleSettings}
          />
          <OfflineAlert />
          {toggleSettings ? (
            <Settings onLoginClick={() => setToggleSettings(false)} />
          ) : (
            GetRouterView()
          )}
        </Router>
      </StoreProvider>
    </div>
  );
};
