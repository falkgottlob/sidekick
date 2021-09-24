import React, { useState, useRef, useEffect } from "react";

import { IconApp, AppStatusTag } from "@app/components";
import { SkButton, SkIcon } from "@commure/sidekick-components-react";
import { AppStatus } from "@commure/sidekick-utils";

interface AppCardProps {
  id: string;
  name: string;
  category?: string;
  description?: string;
  icon?: string;
  iconNotify?: boolean;
  version?: string;
  status?: AppStatus;
  onDelete?: (appId: string) => void;
  onSelect?: () => void;
}

const BASE_CLASS = "app-card";

export const AppCard: React.FC<AppCardProps> = ({
  id,
  name,
  category,
  description,
  icon = "default",
  iconNotify,
  version,
  status,
  onDelete,
  onSelect
}) => {
  const node = useRef<HTMLDivElement>(null);
  const [menuState, setMenuState] = useState(false);

  const handleMenuState = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuState(!menuState);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(id);
    setMenuState(!menuState);
  };

  const handleSelect = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelect?.();
  };

  const handleOutsideClick = (e: Event) => {
    const currentNode = node.current;

    const clickedOutside =
      currentNode !== null && currentNode.contains(e.target as Node) === false;

    if (clickedOutside) {
      setMenuState(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const getToggleButtonClass = () => {
    const toggleButtonClass = `${BASE_CLASS}__action`;
    return menuState
      ? `${toggleButtonClass} ${toggleButtonClass}--active`
      : toggleButtonClass;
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
          <div className={getToggleButtonClass()} ref={node}>
            <SkButton onClick={handleMenuState} isIconOnly>
              <SkIcon icon="KEBAB_MENU" color="neutral-800" />
            </SkButton>
            {menuState && (
              <ul className={`${BASE_CLASS}__menu`}>
                <li
                  className={`${BASE_CLASS}__menu-item`}
                  onClick={handleDelete}
                >
                  <SkIcon icon="MINUS_CIRCLE" color="neutral-800" />
                  <span className={`${BASE_CLASS}__menu-item-text`}>
                    Delete
                  </span>
                </li>
              </ul>
            )}
          </div>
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
