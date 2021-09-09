import React from "react";
import { SkIcon } from "@sidekick/sidekick-components-react";
import { IconName } from "@app/uikit/types";

const BASE_CLASS = "settings-blurb-container";

interface SettingsBlurbProps {
  header: string;
  subText?: string;
  icon: IconName;
  onClick: () => void;
}

export const SettingsBlurb: React.FC<SettingsBlurbProps> = ({
  header,
  subText,
  onClick,
  icon
}) => {
  return (
    <button className={BASE_CLASS} onClick={onClick}>
      <SkIcon icon={icon} size={16} color="neutral-white" />
      <section className={`${BASE_CLASS}__text-section`}>
        <span className={`${BASE_CLASS}__text-section__header`}>{header}</span>
        {subText && (
          <span className={`${BASE_CLASS}__text-section__sub-text`}>
            {subText}
          </span>
        )}
      </section>
    </button>
  );
};
