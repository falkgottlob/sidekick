import React from "react";
import { HashRouter, Route, Switch } from "react-router-dom";

import { Home, Login } from "@/renderer/screens";

import "./styles/all.scss";

const App: React.FC = () => {
  return (
    <div className="sidekick-body">
      <HashRouter>
        <Switch>
          <Route path="/appView" component={Home} />
          <Route path="/" component={Login} />
        </Switch>
      </HashRouter>
    </div>
  );
};
export default App;
