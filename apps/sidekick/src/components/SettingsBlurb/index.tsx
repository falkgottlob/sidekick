import React from "react";
import { Icon } from "@uikit/components";

const HELP_AND_SUPPORT_TEXT = "Help and Support";
const SUPPORT_EMAIL_TEXT = "support@commure.com";
const BASE_CLASS = "settings-blurb-container";

export const SettingsBlurb: React.FC = () => {
  const handleClick = (e: React.MouseEvent) => {
    window.location.href = `mailto:${SUPPORT_EMAIL_TEXT}`;
    e.preventDefault();
  };
  return (
    <div className={BASE_CLASS} onClick={handleClick}>
      <Icon icon="INFO" size={16} fill="neutral-white" />
      <section className={`${BASE_CLASS}__text-section`}>
        <span className={`${BASE_CLASS}__text-section__header`}>
          {HELP_AND_SUPPORT_TEXT}
        </span>
        <span className={`${BASE_CLASS}__text-section__email`}>
          {SUPPORT_EMAIL_TEXT}
        </span>
      </section>
    </div>
  );
};
