import { StrictMode } from "react";
import * as ReactDOM from "react-dom";

import {
  applyPolyfills,
  defineCustomElements
} from "@commure/sidekick-components/loader";

import { App } from "./App";

ReactDOM.render(
  <StrictMode>
    <App />
  </StrictMode>,
  document.getElementById("root")
);

applyPolyfills().then(() => {
  defineCustomElements();
});
