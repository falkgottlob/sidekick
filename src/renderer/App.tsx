import React from "react";
import { HashRouter, Route, Switch } from "react-router-dom";

import { Titlebar } from "@/renderer/components";
import { Home, Login, Settings } from "@/renderer/screens";

import "./styles/all.scss";

// const App: React.FC = () => {
//   const landingPage = process.env.NODE_ENV === "development" ? Home : Login;
//   return (
//     <div className="sidekick-body">
//       <HashRouter>
//         <Route component={Titlebar} />
//         <Switch>
//           <Route path="/" component={landingPage} />
//           <Route path="/appView" component={Home} />
//           <Route path="/login" component={Login} />
//           <Route path="/settings/:userInfo" component={Settings} />
//         </Switch>
//       </HashRouter>
//     </div>
//   );
// };
const App: React.FC = () => {
  const landingPage = process.env.NODE_ENV === "development" ? Home : Login;
  return (
    <div className="sidekick-body">
      <HashRouter>
        <Route component={Titlebar} />
        <Switch>
          <Route path="/" component={landingPage} />
          <Route path="/login" component={Login} />
          <Route path="/settings/:userInfo" component={Settings} />
        </Switch>
      </HashRouter>
    </div>
  );
};
export default App;
