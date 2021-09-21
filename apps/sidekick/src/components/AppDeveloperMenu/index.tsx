import React from "react";

import { SkButton, SkIcon } from "@commure/sidekick-components-react";
import { AppInfo } from "@commure/sidekick-utils";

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
            <SkButton
              className={`${BASE_CLASS}__devtools-icon`}
              onClick={onOpenDevTools}
              isIconOnly
            >
              <SkIcon icon="CODE" size={14} />
            </SkButton>
          )}
          {!hideRuntimeActions && (
            <SkButton
              className={`${BASE_CLASS}__reload-icon`}
              onClick={onReload}
              isIconOnly
            >
              <SkIcon icon="REFRESH" size={14} />
            </SkButton>
          )}
          <SkButton
            className={`${BASE_CLASS}__close-icon`}
            onClick={onClose}
            isIconOnly
          >
            <SkIcon icon="CLOSE" size={14} />
          </SkButton>
        </div>
      </div>
      <div className={`${BASE_CLASS}__body`}>
        <p className={`${BASE_CLASS}__version`}>Version {version}</p>
        <span className={`${BASE_CLASS}__tag`}>Test</span>
      </div>
    </div>
  );
};
