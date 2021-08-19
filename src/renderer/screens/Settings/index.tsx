import React from "react";
import { HelpAndSupport } from "@/renderer/components";
import { LogOutCard } from "@/renderer/components";
import { Button } from "@uikit/components";

const SETTINGS_TEXT = "Settings";
const QUIT_TEXT = "Quit Sidekick";
const BASE_CLASS = "sk-settings";

export const Settings: React.FC = () => {
  return (
    <div className={BASE_CLASS}>
      <h1>{SETTINGS_TEXT}</h1>
      <LogOutCard className={`${BASE_CLASS}__logout-card`} />
      <HelpAndSupport />
      <Button
        theme="dark"
        text={QUIT_TEXT}
        buttonType="primary"
        onClick={() => {
          window.electron.quitApp();
        }}
      />
    </div>
  );
};
