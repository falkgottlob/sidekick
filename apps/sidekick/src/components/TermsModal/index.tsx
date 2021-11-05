import React, { useState } from "react";

import { SkButton, SkCheckbox } from "@commure/sidekick-components-react";

import { PrivacyPolicyLink, TermsAndConditionsLink } from "../LegalLinks";

interface TermsModalProps {
  acceptAction: () => void;
  acceptButtonText: string;
  modalContents: React.FC;
  closeModal: () => void;
}
export const BASE_CLASS = "terms-modal";

export const TermsModal: React.FC<TermsModalProps> = ({
  acceptAction,
  acceptButtonText,
  closeModal,
  // eslint-disable-next-line @typescript-eslint/naming-convention
  modalContents: ModalContents
}) => {
  const [areTermsAccepted, setTermsAccepted] = useState(false);

  return (
    <div className={BASE_CLASS}>
      <div className={`${BASE_CLASS}__values`}>
        <ModalContents />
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
        <SkButton
          fit="loose"
          isDisabled={!areTermsAccepted}
          onClick={acceptAction}
        >
          {acceptButtonText}
        </SkButton>
        <SkButton variant="secondary" fit="loose" onClick={() => closeModal()}>
          Cancel
        </SkButton>
      </div>
    </div>
  );
};
