import React, { useState } from "react";

import { Icons } from "@/renderer/components";
import { Conditions } from "./Conditions";
import { LoginButton } from "./LoginButton";

const welcomMessage = "Kickstart your clinical workflows with Commure Sidekick";

export const Login: React.FC = () => {
  const [areTermsAccepted, setTermsAccepted] = useState(false);

  const handleOptionChange = () => {
    areTermsAccepted ? setTermsAccepted(false) : setTermsAccepted(true);
  };

  return (
    <div className="login-wrapper">
      <p className="welcome-text">{welcomMessage}</p>
      <LoginButton
        disabled={!areTermsAccepted}
        icon={<Icons.IconGoogleMultiColor className="google-logo" size={16} />}
        loginCallback={() => {
          window.electron?.initiateGoogleAuth();
        }}
        text="Sign in with Google"
      />
      <form className="accept-commure-conditions">
        <div className="checkbox-container">
          <label>
            <input
              className="checkbox"
              type="checkbox"
              value="acceptConditions"
              onChange={() => {
                handleOptionChange();
              }}
            />
            <Conditions />
          </label>
        </div>
      </form>
    </div>
  );
};
