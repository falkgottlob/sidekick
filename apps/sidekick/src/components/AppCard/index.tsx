import React from "react";

import { IconApp, AppStatusTag, CardMenu } from "@app/components";
import { AppStatus, AppRemovalType } from "@commure/sidekick-utils";

interface AppCardProps {
  id: string;
  name: string;
  onAbout?: () => void;
  category?: string;
  description?: string;
  icon?: string;
  iconNotify?: boolean;
  version?: string;
  status?: AppStatus;
  onRemove?: (appId: string) => void;
  onSelect?: (position: DOMRect) => void;
  removalType?: AppRemovalType;
}

const BASE_CLASS = "app-card";

export const AppCard: React.FC<AppCardProps> = ({
  id,
  name,
  onAbout,
  category,
  description,
  icon,
  iconNotify,
  version,
  status,
  onRemove,
  onSelect,
  removalType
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
          onAbout={onAbout}
          id={id}
          onRemove={onRemove}
          removalType={removalType}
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
