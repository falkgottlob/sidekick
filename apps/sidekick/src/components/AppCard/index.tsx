import React, { useState, useRef, useEffect } from "react";

import { IconApp, AppStatusTag, CardMenu } from "@app/components";
import { AppStatus } from "@commure/sidekick-utils";

interface AppCardProps {
  id: string;
  name: string;
  aboutAction?: () => void;
  category?: string;
  description?: string;
  icon?: string;
  iconNotify?: boolean;
  version?: string;
  status?: AppStatus;
  onRemove?: (appId: string) => void;
  onSelect?: () => void;
  removalAction?: "Delete" | "Uninstall";
}

const BASE_CLASS = "app-card";

export const AppCard: React.FC<AppCardProps> = ({
  id,
  name,
  aboutAction,
  category,
  description,
  icon = "default",
  iconNotify,
  version,
  status,
  onRemove,
  onSelect,
  removalAction = "Delete"
}) => {
  const handleSelect = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelect?.();
  };

  const getIconNotifyButtonClass = () => {
    const iconNotifyClass = `${BASE_CLASS}__icon`;
    return iconNotify
      ? `${iconNotifyClass} ${iconNotifyClass}--notify`
      : iconNotifyClass;
  };

  return (
    <div className={BASE_CLASS} onClick={handleSelect}>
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
        <div className={`${BASE_CLASS}__content-main`}>
          <div className={`${BASE_CLASS}__info`}>
            <h1 className={`${BASE_CLASS}__name`}>{name}</h1>
            <p className={`${BASE_CLASS}__category`}>{category}</p>
            <p className={`${BASE_CLASS}__desc`}>{description}</p>
          </div>
          <CardMenu
            aboutAction={aboutAction}
            id={id}
            onRemove={onRemove}
            removalAction={removalAction}
          />
        </div>

        {(version || status) && (
          <div className={`${BASE_CLASS}__content-status`}>
            {version && (
              <p className={`${BASE_CLASS}__version`}>Version {version}</p>
            )}
            {status && <AppStatusTag status={status} />}
          </div>
        )}
      </div>
    </div>
  );
};
