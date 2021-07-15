import React from "react";
import "./App.scss";
import { ipcRenderer } from "electron";

const handleToggleView = () => {
  // @ts-ignore: Unreachable code error
  window.electron?.toggleView();
};

const handleSendEvent = () => {
  // @ts-ignore: Unreachable code error
  window.electron?.sendEventToApps("Message from Sidecar");
};

export const App = () => {
  const thisThing = () => {
    ipcRenderer.invoke("Hello");
  };
  return (
    <div className="app-wrapper">
      <h1>SideKick App</h1>
      <button onClick={handleToggleView}>Toggle view</button>
      <button onClick={handleSendEvent}>Send message to Apps</button>
      <button
        onClick={() => {
          thisThing();
        }}
      >
        HELLOOO
      </button>
    </div>
  );
};
