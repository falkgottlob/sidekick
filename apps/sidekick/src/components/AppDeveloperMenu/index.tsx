import React from "react";
import { Icon } from "@uikit/components";
import { AppInfo } from "@sidekick/sidekick-utils";

const BASE_CLASS = "app-developer-menu";

interface Props {
  onClose: () => void;
  onReload: () => void;
  onOpenDevTools: () => void;
  hideRuntimeActions: boolean;
  headerInfo?: AppInfo;
}

export const AppDeveloperMenu: React.FC<Props> = ({
  onClose,
  onReload,
  onOpenDevTools,
  hideRuntimeActions,
  headerInfo
}) => {
  const { name, version, createdOn } = headerInfo ?? {};

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__header`}>
        <div className={`${BASE_CLASS}__info`}>
          <p className={`${BASE_CLASS}__title`}>{name}</p>
          <p className={`${BASE_CLASS}__subtitle`}>Created on {createdOn}</p>
        </div>

        <div className={`${BASE_CLASS}__icons`}>
          {!hideRuntimeActions && (
            <button
              className={`${BASE_CLASS}__devtools-icon`}
              onClick={onOpenDevTools}
            >
              <Icon icon="CODE" size={14} />
            </button>
          )}
          {!hideRuntimeActions && (
            <button className={`${BASE_CLASS}__reload-icon`} onClick={onReload}>
              <Icon icon="REFRESH" size={14} />
            </button>
          )}
          <button className={`${BASE_CLASS}__close-icon`} onClick={onClose}>
            <Icon icon="CLOSE" size={14} />
          </button>
        </div>
      </div>
      <div className={`${BASE_CLASS}__body`}>
        <p className={`${BASE_CLASS}__version`}>Version {version}</p>
        <span className={`${BASE_CLASS}__tag`}>Test</span>
      </div>
    </div>
  );
};
