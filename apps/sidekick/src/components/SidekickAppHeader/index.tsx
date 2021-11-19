import React from "react";

import { CardMenu, IconApp } from "@app/components";
import { SkButton } from "@commure/sidekick-components-react";
import {
  AppRemovalType,
  OpenChannelApps,
  Popover
  //SidekickAppInfo
} from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

interface Props {
  onClose: () => void;
  appInfo: OpenChannelApps;
  popover?: Popover;
  displayAbout?: boolean;
}

const BASE_CLASS = "sk-app-remote__header";

export const SidekickAppHeader: React.FC<Props> = ({
  onClose,
  appInfo,
  popover = Popover.LEFT,
  displayAbout
}) => {
  const { name, appId, customData } = appInfo || {};

  const icon = customData?.icon && `https:${customData?.icon}`;
  const category = customData?.categories?.[0] || "";
  const history = useHistory();

  const goToAbout = () => {
    window.electron.setVisibleBrowserView(false);
    history.push(`/app/${appId}/about`);
  };

  const goToUninstall = () => {
    window.electron.setVisibleBrowserView(false);
    history.push(`/app/${appId}/uninstall`);
  };

  return (
    <div className={BASE_CLASS} data-testid={BASE_CLASS}>
      <div className={`${BASE_CLASS}-wrapper`}>
        {icon && (
          <div className={`${BASE_CLASS}-icon`}>
            {icon === "default" ? (
              <IconApp className={`${BASE_CLASS}-icon-image`} />
            ) : (
              <img
                className={`${BASE_CLASS}-icon-image`}
                src={icon}
                alt="App card icon"
              />
            )}
          </div>
        )}
        <div className={`${BASE_CLASS}-content`}>
          <div className={`${BASE_CLASS}-content-main`}>
            <div className={`${BASE_CLASS}-info`}>
              <p className={`${BASE_CLASS}-name`}>{name}</p>
              <p
                className={`${BASE_CLASS}-category`}
                data-testid={`${BASE_CLASS}-category`}
              >
                {category}
              </p>
            </div>
          </div>
        </div>

        <div className={`${BASE_CLASS}-icons`}>
          <CardMenu
            onAbout={goToAbout}
            removalType={AppRemovalType.UNINSTALL}
            displayAbout={displayAbout}
            onRemovalActionClicked={goToUninstall}
            popover={popover}
          />
          <SkButton
            className={`${BASE_CLASS}-close-icon`}
            ariaLabel={`${BASE_CLASS}-close-icon`}
            onClick={onClose}
            isIconOnly
            icon="CLOSE"
          />
        </div>
      </div>
    </div>
  );
};
