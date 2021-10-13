import React from "react";

import { CardMenu, IconApp } from "@app/components";
import { SkButton } from "@commure/sidekick-components-react";
import {
  AppRemovalType,
  Popover,
  SidekickAppInfo
} from "@commure/sidekick-utils";
import { useLocation } from "react-router-dom";

const BASE_CLASS = "sidekick-app-header";

interface Location {
  pathname: string;
  state: unknown;
}
interface Props {
  onClose: () => void;
  headerInfo: SidekickAppInfo;
}
export const SidekickAppHeader: React.FC<Props> = ({ onClose, headerInfo }) => {
  const { aboutApp, app, uninstall } = headerInfo;
  const location: Location = useLocation();

  const icon = app.customData?.icon
    ? `https:${app.customData?.icon}`
    : undefined;
  const category = app.customData?.categories?.join(", ") || "";

  const handleAboutInfo = () => {
    window.electron.toggleBrowserView("remove");
    aboutApp?.(app, location);
  };

  return (
    <div className={BASE_CLASS}>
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
              <p className={`${BASE_CLASS}__name`}>{app.name}</p>
              <p className={`${BASE_CLASS}__category`}>{category}</p>
            </div>
          </div>
        </div>

        <div className={`${BASE_CLASS}__icons`}>
          <CardMenu
            onAbout={aboutApp && handleAboutInfo}
            id={app.appId}
            onRemove={uninstall}
            removalType={AppRemovalType.UNINSTALL}
            popover={Popover.LEFT}
          />
          <SkButton
            className={`${BASE_CLASS}__close-icon`}
            onClick={onClose}
            isIconOnly
            icon="CLOSE"
          />
        </div>
      </div>
    </div>
  );
};
