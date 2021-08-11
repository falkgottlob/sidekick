import React from "react";
import "./AppDeveloperMenu.scss";
import { Icon } from "@uikit/components";

const BASE_CLASS = "app-menu";

interface Props {
  onClose: () => void;
  onReload: () => void;
  onOpenDevTools: () => void;
}

const AppDeveloperMenu: React.FC<Props> = ({
  onClose,
  onReload,
  onOpenDevTools
}) => {
  return (
    <div className={`${BASE_CLASS}`}>
      <div className={`${BASE_CLASS}__info`}>
        <p className={`${BASE_CLASS}__title`}>
          BMI Calculator <span className={`${BASE_CLASS}__tag`}>test mode</span>
        </p>
        <p className={`${BASE_CLASS}__subtitle`}>Productivity</p>
      </div>

      <div className={`${BASE_CLASS}__icons`}>
        <div
          className={`${BASE_CLASS}__devtools-icon`}
          onClick={onOpenDevTools}
        >
          <Icon icon="CODE" size={14} />
        </div>
        <div className={`${BASE_CLASS}__reload-icon`} onClick={onReload}>
          <Icon icon="REFRESH" size={14} />
        </div>
        <div className={`${BASE_CLASS}__close-icon`} onClick={onClose}>
          <Icon icon="CLOSE" size={14} />
        </div>
      </div>
    </div>
  );
};

export default AppDeveloperMenu;
