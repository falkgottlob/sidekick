import React from "react";
import { HashRouter, Route, Switch } from "react-router-dom";

import { Titlebar } from "@/renderer/components";
import { Home, Login, Settings } from "@/renderer/screens";

import "./styles/all.scss";

const App: React.FC = () => {
  return (
    <div className="sidekick-body">
      <HashRouter>
        <Route component={Titlebar} />
        <Switch>
          <Route path="/appView" component={Home} />
          <Route path="/settings/:userInfo" component={Settings} />
          <Route path="/" component={Login} />
        </Switch>
      </HashRouter>
    </div>
  );
};
export default App;
