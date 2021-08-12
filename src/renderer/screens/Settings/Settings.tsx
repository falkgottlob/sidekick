import React from "react";
import { UserDisplay } from "@/renderer/components";
import { UserProvider } from "./userContext";

const SETTINGS_TEXT = "Settings";

export const Settings: React.FC = () => {
  return (
    <div className="settings-wrapper">
      <h1>{SETTINGS_TEXT}</h1>
      <UserProvider>
        <UserDisplay />
      </UserProvider>
    </div>
  );
};
