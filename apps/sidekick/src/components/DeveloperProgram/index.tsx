import React, { useState } from "react";

import { TERMS_AND_CONDITIONS_URL, PRIVACY_POLICY_URL } from "@app/static";
import {
  SkButton,
  SkCheckbox,
  SkIcon
} from "@commure/sidekick-components-react";
import { StoreKey, UserRole } from "@commure/sidekick-utils";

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

  const changeToDeveloperRole = () =>
    window.electron
      ?.updateReactStoreValue(StoreKey.USER_ROLE, UserRole.DEVELOPER)
      .then(() => {
        closeModal();
      })
      .catch(e => {
        console.error(e);
      });

  const goBack = () => {
    closeModal();
  };

  const values = [
    "Get your healthcare technology in front of those who need it most",
    "Unlock powerful integrations using Commure's APIs",
    "Build quickly and intelligently using a best-in-class component library and Developer Kit",
    "Test with ease, speed, and simplicity using Sidekick"
  ];
  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__values`}>
        <div className={`${BASE_CLASS}__header`}>
          Join the Developer Program
        </div>
        <div className={`${BASE_CLASS}__subtext`}>
          To continue, please review and accept the terms and conditions below.
        </div>
        {values.map(value => (
          <Value title={value} key={value} />
        ))}
      </div>
      <div className={`${BASE_CLASS}__footer`}>
        <div className={`${BASE_CLASS}__footer-section`}>
          <SkCheckbox
            isChecked={areTermsAccepted}
            onSkChange={() => {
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
        <SkButton
          fit="loose"
          isDisabled={!areTermsAccepted}
          onClick={changeToDeveloperRole}
        >
          Join as a Developer
        </SkButton>
        <SkButton variant="secondary" fit="loose" onClick={goBack}>
          Cancel
        </SkButton>
      </div>
    </div>
  );
};
