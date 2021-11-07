import React, { useEffect, useState, useRef } from "react";

import { SkButton, SkIcon } from "@commure/sidekick-components-react";
import { AppRemovalType, Popover } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

const BASE_CLASS = "card-menu";

interface CardMenuProps {
  onAbout?: () => void;
  id: string;
  removalType?: AppRemovalType;
  popover?: Popover;
  displayAbout?: boolean;
  onDeleteLocalApp?: (appId: string) => void;
}
export const CardMenu: React.FC<CardMenuProps> = ({
  onAbout,
  id,
  displayAbout,
  removalType = AppRemovalType.DELETE,
  popover = Popover.BOTTOM,
  onDeleteLocalApp
}) => {
  const node = useRef<HTMLDivElement>(null);
  const [menuState, setMenuState] = useState(false);
  const history = useHistory();

  const getToggleButtonClass = () => {
    const toggleButtonClass = `${BASE_CLASS}__action`;
    return menuState
      ? `${toggleButtonClass} ${toggleButtonClass}--active`
      : toggleButtonClass;
  };

  const handleMenuState = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuState(!menuState);
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuState(!menuState);
    if (removalType === AppRemovalType.UNINSTALL) {
      history.push(`/app/${id}/uninstall`);
    } else {
      onDeleteLocalApp?.(id);
    }
  };

  const handleAboutClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAbout?.();
    history.push(`/app/${id}/about`);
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
    <div className={getToggleButtonClass()} ref={node}>
      <SkButton onClick={handleMenuState} isIconOnly icon="KEBAB_MENU" />
      {menuState && (
        <ul className={`${BASE_CLASS}__container__${popover}`}>
          <li
            className={`${BASE_CLASS}__container-item`}
            onClick={handleRemove}
          >
            <SkIcon icon="MINUS_CIRCLE" color="neutral-700" />
            <span className={`${BASE_CLASS}__container-item-text`}>
              {removalType}
            </span>
          </li>
          {displayAbout && (
            <li
              className={`${BASE_CLASS}__container-item`}
              onClick={handleAboutClick}
            >
              <SkIcon icon="INFO" color="neutral-700" />
              <span className={`${BASE_CLASS}__container-item-text`}>
                About
              </span>
            </li>
          )}
        </ul>
      )}
    </div>
  );
};
