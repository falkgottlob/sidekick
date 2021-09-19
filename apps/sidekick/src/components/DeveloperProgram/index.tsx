import React, { useState } from "react";

import { TERMS_AND_CONDITIONS_URL, PRIVACY_POLICY_URL } from "@app/static";
import { SkIcon } from "@commure/sidekick-components-react";
import { UserRole } from "@commure/sidekick-utils";

const BASE_CLASS = "developer-program";

interface ValueProp {
  title: string;
}

const Value: React.FC<ValueProp> = ({ title }) => {
  return (
    <div className={`${BASE_CLASS}__value`}>
      <SkIcon size={80} icon="CLOUD" color="primary-200" />
      <div className={`${BASE_CLASS}__value-text`}>{title}</div>
    </div>
  );
};

interface DeveloperProgramProps {
  closeModal: () => void;
}
export const DeveloperProgram: React.FC<DeveloperProgramProps> = ({
  closeModal
}) => {
  const [areTermsAccepted, setTermsAccepted] = useState(false);

  const openWindow = (url: string) => {
    window.electron.openDocumentLink(url);
  };

  const getDeveloperButtonClass = () => {
    const footerButtonClass = `${BASE_CLASS}__footer-button`;
    return areTermsAccepted
      ? `${footerButtonClass} ${footerButtonClass}--active`
      : footerButtonClass;
  };

  const changeToDeveloperRole = () => {
    try {
      window.electron?.ipcRendererInvoke(
        "sendUserRoleToStore",
        UserRole.DEVELOPER
      );
      closeModal();
    } catch (e) {
      console.error("Error occurred when switching roles");
    }
  };

  const goBack = () => {
    closeModal();
  };
  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__header`}>Join Our Developer Program</div>
      <div className={`${BASE_CLASS}__values`}>
        {["Item 1", "Item 2", "Item 3", "Item 4"].map(value => (
          <Value title={value} key={value} />
        ))}
      </div>
      <div className={`${BASE_CLASS}__footer`}>
        <div className={`${BASE_CLASS}__footer-section`}>
          <input
            type="checkbox"
            onChange={() => {
              setTermsAccepted(!areTermsAccepted);
            }}
          />
          <p className={`${BASE_CLASS}__footer-section--text`}>
            I accept
            <button
              className={`${BASE_CLASS}__footer-section--link`}
              onClick={() => {
                openWindow(TERMS_AND_CONDITIONS_URL);
              }}
            >
              Terms &amp; Conditions
            </button>
            &amp;
            <button
              className={`${BASE_CLASS}__footer-section--link`}
              onClick={() => {
                openWindow(PRIVACY_POLICY_URL);
              }}
            >
              Privacy Policy
            </button>
          </p>
        </div>
        <button
          className={getDeveloperButtonClass()}
          onClick={changeToDeveloperRole}
        >
          Join as a Developer
        </button>
        <button
          className={`${BASE_CLASS}__footer-button ${BASE_CLASS}__footer-button--cancel`}
          onClick={goBack}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
