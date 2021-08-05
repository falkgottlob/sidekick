import React from "react";

import { termsAndConditionsLink, privacyPolicyLink } from "@/renderer/static";

const openDocumentLink = (documentLink: string) => {
  window.electron?.openDocumentLink(documentLink);
};
export const Conditions: React.FC = () => {
  // TODO: ipcRenderer function to launch BrowserView with policy links
  return (
    <p className="conditions-text">
      To continue, click the box to agree to our
      <button
        className="documentation-link"
        onClick={() => {
          openDocumentLink(termsAndConditionsLink);
        }}
      >
        Terms and Conditions
      </button>
      and{" "}
      <button
        className="documentation-link"
        onClick={() => {
          openDocumentLink(privacyPolicyLink);
        }}
      >
        Privacy Policy
      </button>
    </p>
  );
};
