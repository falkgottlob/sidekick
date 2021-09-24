import React from "react";

import { TitleBar } from "@app/components";
import { PrivateRoute } from "@app/components/PrivateRoute";
import { Home, Login, Settings, AppLaunch } from "@app/screens";
import { UserRole } from "@commure/sidekick-utils";
import { HashRouter as Router, Route, Switch } from "react-router-dom";

import { StoreProvider } from "./StoreContext";

import "./styles/all.scss";

export const App: React.FC = () => {
  return (
    <div className="sidekick-body">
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
            <Route path="/" component={Login} />
          </Switch>
        </Router>
      </StoreProvider>
    </div>
  );
};
