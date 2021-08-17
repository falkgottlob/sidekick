import React from "react";
import { HashRouter as Router, Route, Switch } from "react-router-dom";

import { Titlebar } from "@/renderer/components";
import { Home, Login, Settings, AppLaunch } from "@/renderer/screens";
import { StoreProvider } from "./storeContext";

import "./styles/all.scss";

export const App: React.FC = () => {
  return (
    <div className="sidekick-body">
      <StoreProvider>
        <Router>
          <Route component={Titlebar} />
          <Switch>
            <Route path="/app-view" component={Home} />
            <Route path="/settings" component={Settings} />
            <Route path="/app-launch" component={AppLaunch} />
            <Route path="/" component={Login} />
          </Switch>
        </Router>
      </StoreProvider>
    </div>
  );
};
