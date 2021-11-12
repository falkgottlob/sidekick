import React from "react";

import { CardMenu, IconApp } from "@app/components";
import { SkButton } from "@commure/sidekick-components-react";
import { AppRemovalType, Popover } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

interface SidekickAppHeaderProps {
  onClose: () => void;
  popover?: Popover;
  displayAbout?: boolean;
  headerDetails: {
    name: string;
    category: string;
    icon?: string;
    id: string;
  };
}

const BASE_CLASS = "sidekick-app-header";

export const SidekickAppHeader: React.FC<SidekickAppHeaderProps> = ({
  onClose,
  popover = Popover.LEFT,
  displayAbout,
  headerDetails
}) => {
  const history = useHistory();
  const { name, category, icon, id } = headerDetails;
  const appIcon = icon ? `https:${icon}` : undefined;

  const handleAboutInfo = () => {
    window.electron.setVisibleBrowserView(false);
    history.push(`/app/${id}/about`);
  };

  const goToUninstall = () => {
    window.electron.setVisibleBrowserView(false);
    history.push(`/app/${id}/uninstall`);
  };

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__header`}>
        {appIcon && (
          <div className={`${BASE_CLASS}__icon`}>
            {appIcon === "default" ? (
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
              <p className={`${BASE_CLASS}__name`}>{name}</p>
              <p className={`${BASE_CLASS}__category`}>{category}</p>
            </div>
          </div>
        </div>

        <div className={`${BASE_CLASS}__icons`}>
          <CardMenu
            onAbout={handleAboutInfo}
            displayAbout={displayAbout}
            removalType={AppRemovalType.UNINSTALL}
            onRemovalActionClicked={goToUninstall}
            popover={popover}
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
