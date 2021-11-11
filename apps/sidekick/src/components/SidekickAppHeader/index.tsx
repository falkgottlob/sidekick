import React from "react";

import { CardMenu, IconApp } from "@app/components";
import { SkButton } from "@commure/sidekick-components-react";
import {
  AppRemovalType,
  Popover,
  SidekickAppInfo
} from "@commure/sidekick-utils";
import { useLocation } from "react-router-dom";

interface Props {
  onClose: () => void;
  headerInfo: SidekickAppInfo;
  popover?: Popover;
  onRemove?: () => void;
}

const BASE_CLASS = "sk-app-remote__header";

export const SidekickAppHeader: React.FC<Props> = ({
  onClose,
  headerInfo,
  popover = Popover.LEFT,
  onRemove
}) => {
  const { aboutApp, app } = headerInfo;
  const location = useLocation();
  const { name, appId, customData } = app || {};

  const icon = customData?.icon && `https:${customData?.icon}`;
  const category = customData?.categories?.[0] || "";

  const handleAboutInfo = () => {
    window.electron.setVisibleBrowserView(false);
    aboutApp?.(app, location);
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
            onAbout={aboutApp && handleAboutInfo}
            id={appId}
            onRemove={onRemove}
            removalType={AppRemovalType.UNINSTALL}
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
