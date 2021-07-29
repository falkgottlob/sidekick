import React, { Component } from "react";
import { RouteComponentProps } from "react-router";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

import { App } from "./App/App";
import { GoogleLogin } from "./Login";
import "../styles/all.scss";

type ViewOptions = {
  [key: string]: JSX.Element;
};
class ViewManager extends Component {
  static Views(): ViewOptions {
    return {
      appView: <App />,
      googleLogin: <GoogleLogin />
    };
  }
  static View(props: RouteComponentProps) {
    let name = props.location.search.substr(1);
    let view = ViewManager.Views()[name];
    if (view == null) throw new Error(`View “ + ${name} +  'is undefined'`);
    return view;
  }

  render() {
    return (
      <div className="app-wrapper">
        <Router>
          <div>
            <Route path="/" component={ViewManager.View} />
          </div>
        </Router>
      </div>
    );
  }
}
export default ViewManager;
// render() {
//   return (
//     <Router>
//       <Switch>
//         <Route path="/googleLogin" component={GoogleLogin} />
//         <Route path="/appView" component={App} />
//       </Switch>
//     </Router>
//   );
// }
