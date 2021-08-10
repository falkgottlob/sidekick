import React from "react";
import { HashRouter as Router, Route, Switch } from "react-router-dom";

import { Titlebar } from "@/renderer/components";
import { Home, Login, Settings } from "@/renderer/screens";

import "./styles/all.scss";

const App: React.FC = () => {
  return (
    <div className="sidekick-body">
      <Router>
        <Route component={Titlebar} />
        <Switch>
          <Route path="/app-view" component={Home} />
          <Route path="/settings/:userInfo" component={Settings} />
          <Route path="/" component={Login} />
        </Switch>
      </Router>
    </div>
  );
};
export default App;
