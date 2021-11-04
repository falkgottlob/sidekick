import React, { useState } from "react";

import { SkButton, SkCheckbox } from "@commure/sidekick-components-react";
import { UserRole } from "@commure/sidekick-utils";

import { DeveloperProgram, TermsAndConditionsBody } from "./Body";
import { ACCEPT_DEVELOPER, ACCEPT_NEW_TERMS, BASE_CLASS } from "./constants";
import { PrivacyPolicyLink, TermsAndConditionsLink } from "./Links";

interface AgreeToTermsProps {
  modalType: "DEVELOPER_PROGRAM" | "TERMS_AND_CONDITIONS";
  closeModal: () => void;
}

export const AgreeToTerms: React.FC<AgreeToTermsProps> = ({
  modalType,
  closeModal
}) => {
  const [areTermsAccepted, setTermsAccepted] = useState(false);

  const changeToDeveloperRole = async () => {
    try {
      await window.electron?.updateOpenChannelUserData({
        sidekickRole: UserRole.DEVELOPER,
        // TODO: PLAT2-7752 store data on a per device basis
        acceptedDeveloperTos: true
      });
      closeModal();
    } catch (e) {
      console.error(e);
    }
  };

  const updateUserTermsAndConditions = async () => {
    // TODO: PLAT2-9680 implement T&C UI
    console.log("UPDATING T&C");
  };

  const dispatcher = {
    DEVELOPER_PROGRAM: {
      ValueBody: DeveloperProgram,
      onChange: changeToDeveloperRole,
      acceptButton: ACCEPT_DEVELOPER
    },
    TERMS_AND_CONDITIONS: {
      ValueBody: TermsAndConditionsBody,
      onChange: updateUserTermsAndConditions,
      acceptButton: ACCEPT_NEW_TERMS
    }
  };

  const { acceptButton, onChange, ValueBody } = dispatcher[modalType];

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__values`}>
        <ValueBody />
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
            I accept <TermsAndConditionsLink />; <PrivacyPolicyLink />
          </p>
        </div>
        <SkButton fit="loose" isDisabled={!areTermsAccepted} onClick={onChange}>
          {acceptButton}
        </SkButton>
        <SkButton variant="secondary" fit="loose" onClick={() => closeModal()}>
          Cancel
        </SkButton>
      </div>
    </div>
  );
};
