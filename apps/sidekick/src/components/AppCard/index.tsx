import React from "react";

import { IconApp, AppStatusTag, CardMenu } from "@app/components";
import { AppStatus, AppRemovalType } from "@commure/sidekick-utils";

interface AppCardProps {
  id: string,
  name: string;
  category?: string;
  description?: string;
  icon?: string;
  iconNotify?: boolean;
  version?: string;
  status?: AppStatus;
  onRemovalActionClicked?: () => void;
  onSelect?: (position: DOMRect) => void;
  removalType?: AppRemovalType;
  displayAbout?: boolean;
  onAboutClicked?: () => void;
}

const BASE_CLASS = "app-card";

export const AppCard: React.FC<AppCardProps> = ({
  id,
  name,
  category,
  description,
  icon,
  iconNotify,
  version,
  status,
  onSelect,
  removalType,
  onRemovalActionClicked,
  displayAbout,
  onAboutClicked
}) => {
  const handleSelect = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const position = e.currentTarget.getBoundingClientRect();
    onSelect?.(position);
  };

  const getIconNotifyButtonClass = () => {
    const iconNotifyClass = `${BASE_CLASS}__icon`;
    return iconNotify
      ? `${iconNotifyClass} ${iconNotifyClass}--notify`
      : iconNotifyClass;
  };

  return (
    <div
      className={BASE_CLASS}
      onClick={handleSelect}
      data-testid={`${BASE_CLASS}__${id}`}
    >
      <div
        className={`${BASE_CLASS}__main`}
        data-testid={`${BASE_CLASS}__main`}
      >
        {icon && (
          <div className={getIconNotifyButtonClass()}>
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
          <h1 className={`${BASE_CLASS}__name`}>{name}</h1>
          <p className={`${BASE_CLASS}__category`}>{category}</p>
          <p className={`${BASE_CLASS}__desc`}>{description}</p>
        </div>

        <CardMenu
          onAbout={onAboutClicked}
          displayAbout={displayAbout}
          removalType={removalType}
          onRemovalActionClicked={onRemovalActionClicked}
        />
      </div>
      {(version || status) && (
        <div className={`${BASE_CLASS}__additional-info`}>
          {version && (
            <p className={`${BASE_CLASS}__version`}>Version {version}</p>
          )}
          {status && <AppStatusTag status={status} />}
        </div>
      )}
    </div>
  );
};
