import React from "react";
import { HashRouter, Route, Switch } from "react-router-dom";
import { Home } from "./components/Home/Home";
import { GoogleLogin } from "./components/Login";
import "./styles/all.scss";

const App = () => {
  return (
    <div className="sidekick-body">
      <HashRouter>
        <Switch>
          <Route path="/appView" component={Home} />
          <Route path="/" component={GoogleLogin} />
        </Switch>
      </HashRouter>
    </div>
  );
};
export default App;
