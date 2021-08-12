import React from "react";
import { Icon } from "@uikit/components";

const BASE_CLASS = "app-developer-menu";

interface Props {
  onClose: () => void;
  onReload: () => void;
  onOpenDevTools: () => void;
  hideRuntimeActions: boolean;
}

const AppDeveloperMenu: React.FC<Props> = ({
  onClose,
  onReload,
  onOpenDevTools,
  hideRuntimeActions
}) => {
  return (
    <div className={`${BASE_CLASS}`}>
      <div className={`${BASE_CLASS}__header`}>
        <div className={`${BASE_CLASS}__info`}>
          <p className={`${BASE_CLASS}__title`}>Local App 1</p>
          <p className={`${BASE_CLASS}__subtitle`}>Created on 2/3/21</p>
        </div>

        <div className={`${BASE_CLASS}__icons`}>
          {!hideRuntimeActions && (
            <div
              className={`${BASE_CLASS}__devtools-icon`}
              onClick={onOpenDevTools}
            >
              <Icon icon="CODE" size={14} />
            </div>
          )}
          {!hideRuntimeActions && (
            <div className={`${BASE_CLASS}__reload-icon`} onClick={onReload}>
              <Icon icon="REFRESH" size={14} />
            </div>
          )}
          <div className={`${BASE_CLASS}__close-icon`} onClick={onClose}>
            <Icon icon="CLOSE" size={14} />
          </div>
        </div>
      </div>
      <div className={`${BASE_CLASS}__body`}>
        <p className={`${BASE_CLASS}__version`}>Version 0.0.0</p>
        <span className={`${BASE_CLASS}__tag`}>Test</span>
      </div>
    </div>
  );
};

export default AppDeveloperMenu;
