import React, { useEffect, useState, useRef } from "react";

import { SkButton, SkIcon } from "@commure/sidekick-components-react";
import { AppRemovalType, Popover } from "@commure/sidekick-utils";

const BASE_CLASS = "card-menu";

interface CardMenuProps {
  onAbout?: () => void;
  id: string;
  onRemove?: (appId: string) => void;
  removalType?: AppRemovalType;
  popover?: Popover;
}
export const CardMenu: React.FC<CardMenuProps> = ({
  onAbout,
  id,
  onRemove,
  removalType = AppRemovalType.DELETE,
  popover = Popover.BOTTOM
}) => {
  const node = useRef<HTMLDivElement>(null);
  const [menuState, setMenuState] = useState(false);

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
    onRemove?.(id);
    setMenuState(!menuState);
  };

  const handleAboutClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAbout?.();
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
      <SkButton
        ariaLabel={`${BASE_CLASS}__kebab-menu`}
        onClick={handleMenuState}
        isIconOnly
        icon="KEBAB_MENU"
      />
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
          {onAbout && (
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
