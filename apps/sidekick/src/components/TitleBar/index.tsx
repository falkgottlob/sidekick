import React from "react";

import { IconCommure, IconOfflineState, ToolTip } from "@app/components";
import { useStore } from "@app/StoreContext";
import { SkButton } from "@commure/sidekick-components-react";

const BASE_CLASS = "sk-title-bar";
const OFFLINE_MESSAGE =
  " You are currently working offline, some of the actions might be restricted.";

interface TitleBarProps {
  onSettingsToggle: () => void;
  settingsActive: boolean;
}

export const TitleBar: React.FC<TitleBarProps> = ({
  onSettingsToggle,
  settingsActive
}) => {
  const store = useStore();
  const handleToggleView = () => {
    window.electron.toggleView();
  };
  const settingsActiveClass = settingsActive
    ? `${BASE_CLASS}__settings--active`
    : "";

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__left-icons`}>
        <SkButton
          onClick={handleToggleView}
          cursor="default"
          isIconOnly
          isOnPrimary
          icon="PUSH"
        />
      </div>
      <IconCommure className={`${BASE_CLASS}__logo`} />
      <div className={`${BASE_CLASS}__right-icons`}>
        {store?.isOffline && (
          <ToolTip message={OFFLINE_MESSAGE}>
            <IconOfflineState className={`${BASE_CLASS}__offline__logo`} />
          </ToolTip>
        )}
        <SkButton
          className={settingsActiveClass}
          onClick={onSettingsToggle}
          cursor="default"
          isIconOnly
          isOnPrimary
          icon="SETTINGS"
        />
      </div>
    </div>
  );
};
