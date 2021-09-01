import React, { useState, useRef, useEffect } from "react";
import { Button, Icon } from "@uikit/components";
import { IconApp, AppStatusTag } from "@app/components";
import { AppStatus } from "@sidekick/sidekick-utils";

type AppCardProps = {
  id: string;
  name: string;
  description: string;
  icon?: string;
  iconNotify?: boolean;
  version?: string;
  status?: AppStatus;
  onDelete?: (appId: string) => void;
  onSelect?: () => void;
};

export const AppCard: React.FC<AppCardProps> = ({
  id,
  name,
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

  return (
    <div className="app-card" onClick={handleSelect}>
      {icon && (
        <div
          className={`app-card__icon ${
            iconNotify ? "app-card__icon--notify" : ""
          }`}
        >
          {icon === "default" ? (
            <IconApp className="app-card__icon-image" />
          ) : (
            <img
              className="app-card__icon-image"
              src={icon}
              alt="App card icon"
            />
          )}
        </div>
      )}
      <div className="app-card__content">
        <div className="app-card__content-main">
          <div className="app-card__info">
            <h1 className="app-card__name">{name}</h1>
            <p className="app-card__desc">{description}</p>
          </div>
          <div className="app-card__action" ref={node}>
            <Button
              icon="KEBAB_MENU"
              buttonType="icon"
              onClick={handleMenuState}
            />
            {menuState && (
              <ul className="app-card__menu">
                <li className="app-card__menu-item" onClick={handleDelete}>
                  <Icon icon="MINUS_CIRCLE" fill="neutral-800" />
                  <span className="app-card__menu-item-text">Delete</span>
                </li>
              </ul>
            )}
          </div>
        </div>

        {(version || status) && (
          <div className="app-card__content-status">
            {version && <p className="app-card__version">Version {version}</p>}
            {status && <AppStatusTag status={status} />}
          </div>
        )}
      </div>
    </div>
  );
};
