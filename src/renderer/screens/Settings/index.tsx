import React from "react";
import { UserDisplay } from "@/renderer/components";

const SETTINGS_TEXT = "Settings";

export const Settings: React.FC = () => {
  return (
    <div className="settings-wrapper">
      <h1>{SETTINGS_TEXT}</h1>
      <UserDisplay />
    </div>
  );
};
