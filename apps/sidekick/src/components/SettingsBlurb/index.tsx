import React, { ComponentProps } from "react";

import { SkIcon } from "@commure/sidekick-components-react";

const BASE_CLASS = "settings-blurb-container";

interface SettingsBlurbProps {
  header: string;
  subText?: string;
  icon: ComponentProps<typeof SkIcon>["icon"];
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
