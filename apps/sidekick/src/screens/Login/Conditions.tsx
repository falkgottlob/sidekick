import React from "react";

import { TERMS_AND_CONDITIONS_URL, PRIVACY_POLICY_URL } from "@app/static";

const openDocumentLink = (documentLink: string) => {
  window.electron.openDocumentLink(documentLink);
};
export const Conditions: React.FC = () => {
  return (
    <p className="conditions-text">
      To continue, click the box to agree to our
      <button
        className="documentation-link"
        onClick={() => {
          openDocumentLink(TERMS_AND_CONDITIONS_URL);
        }}
      >
        Terms and Conditions
      </button>
      and{" "}
      <button
        className="documentation-link"
        onClick={() => {
          openDocumentLink(PRIVACY_POLICY_URL);
        }}
      >
        Privacy Policy
      </button>
    </p>
  );
};
