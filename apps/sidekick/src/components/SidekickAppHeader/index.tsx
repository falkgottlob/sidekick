import React from "react";

import { IconApp } from "@app/components";
import { SkButton } from "@commure/sidekick-components-react";
import { AppInfo } from "@commure/sidekick-utils";

const BASE_CLASS = "sidekick-app-header";

interface Props {
  onClose: () => void;
  headerInfo?: AppInfo;
}
export const SidekickAppHeader: React.FC<Props> = ({ onClose, headerInfo }) => {
  const { name, icon, category } = headerInfo ?? {};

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
              <h1 className={`${BASE_CLASS}__name`}>{name}</h1>
              <p className={`${BASE_CLASS}__category`}>{category}</p>
            </div>
          </div>
        </div>

        <div className={`${BASE_CLASS}__icons`}>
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
