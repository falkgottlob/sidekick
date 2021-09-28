import React, { useState } from "react";

import { TERMS_AND_CONDITIONS_URL, PRIVACY_POLICY_URL } from "@app/static";
import { SkButton, SkCheckbox } from "@commure/sidekick-components-react";
import { StoreKey, UserRole } from "@commure/sidekick-utils";

import { DEVELOPER_PROGRAM_VALUES } from "./constants";

const BASE_CLASS = "developer-program";

interface ValueProp {
  title: string;
  icon: React.FC;
}
// eslint-disable-next-line @typescript-eslint/naming-convention
const Value: React.FC<ValueProp> = ({ title, icon: Icon }) => {
  return (
    <div className={`${BASE_CLASS}__value`}>
      <Icon />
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

  const changeToDeveloperRole = async () => {
    try {
      await window.electron?.updateReactStoreValue(
        StoreKey.USER_ROLE,
        UserRole.DEVELOPER
      );
      await window.electron?.updateReactStoreValue(
        StoreKey.ACCEPTED_DEV_TOC,
        true
      );
      closeModal();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__values`}>
        <div className={`${BASE_CLASS}__header`}>
          Join the Developer Program
        </div>
        <div className={`${BASE_CLASS}__subtext`}>
          To continue, please review and accept the terms and conditions below.
        </div>
        {DEVELOPER_PROGRAM_VALUES.map(value => (
          <Value title={value.title} icon={value.icon} key={value.title} />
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
        <SkButton variant="secondary" fit="loose" onClick={() => closeModal()}>
          Cancel
        </SkButton>
      </div>
    </div>
  );
};
