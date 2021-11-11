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
const BASE_CLASS = "sidekick-app-header";
export const SidekickAppHeader: React.FC<Props> = ({
  onClose,
  headerInfo = {},
  popover = Popover.LEFT,
  onRemove
}) => {
  const { aboutApp, app } = headerInfo;
  const location = useLocation();

  const icon = app?.customData?.icon
    ? `https:${app?.customData?.icon}`
    : undefined;
  const category = app?.customData?.categories?.[0] || "";

  const handleAboutInfo = () => {
    window.electron.setVisibleBrowserView(false);
    aboutApp?.(app, location);
  };

  return (
    <div className={BASE_CLASS} data-testid={BASE_CLASS}>
      <div className={`${BASE_CLASS}__header`}>
        {icon && (
          <div className={`${BASE_CLASS}__icon`}>
            {icon === "default" ? (
              <IconApp className={`${BASE_CLASS}__icon-image`} />
            ) : (
              <img
                className={`${BASE_CLASS}__icon-image`}
                src={icon}
                alt="App card icon"
              />
            )}
          </div>
        )}
        <div className={`${BASE_CLASS}__content`}>
          <div className={`${BASE_CLASS}__content-main`}>
            <div className={`${BASE_CLASS}__info`}>
              <p className={`${BASE_CLASS}__name`}>{app?.name}</p>
              <p
                className={`${BASE_CLASS}__category`}
                data-testid={`${BASE_CLASS}__category`}
              >
                {category}
              </p>
            </div>
          </div>
        </div>

        <div className={`${BASE_CLASS}__icons`}>
          <CardMenu
            onAbout={aboutApp && handleAboutInfo}
            id={app?.appId}
            onRemove={onRemove}
            removalType={AppRemovalType.UNINSTALL}
            popover={popover}
          />
          <SkButton
            className={`${BASE_CLASS}__close-icon`}
            ariaLabel={`${BASE_CLASS}__close-icon`}
            onClick={onClose}
            isIconOnly
            icon="CLOSE"
          />
        </div>
      </div>
    </div>
  );
};
