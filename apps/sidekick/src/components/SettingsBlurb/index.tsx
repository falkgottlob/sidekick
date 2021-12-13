import React, { ComponentProps, MouseEvent } from "react";

import { SkIcon, SkLoader } from "@commure/sidekick-components-react";

const BASE_CLASS = "settings-blurb-container";

interface SettingsBlurbProps {
  header: string;
  subText?: string;
  icon: ComponentProps<typeof SkIcon>["icon"];
  onClick: (event: MouseEvent) => void;
  isLoading?: boolean;
}

export const SettingsBlurb: React.FC<SettingsBlurbProps> = ({
  header,
  subText,
  onClick,
  icon,
  isLoading
}) => {
  return (
    <button className={BASE_CLASS} onClick={onClick} disabled={isLoading}>
      <SkIcon icon={icon} size={16} color="neutral-white" />
      <section className={`${BASE_CLASS}__text-section`}>
        <span className={`${BASE_CLASS}__text-section__header`}>{header}</span>
        {subText && (
          <span className={`${BASE_CLASS}__text-section__sub-text`}>
            {subText}
          </span>
        )}
      </section>
      {isLoading && <SkLoader size={24} />}
    </button>
  );
};
