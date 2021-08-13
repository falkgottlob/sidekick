import React, { useState } from "react";

import { IconGoogleMultiColor } from "@/renderer/components";
import { Conditions } from "./Conditions";
import { LoginButton } from "./LoginButton";

const welcomeMessage =
  "Kickstart your clinical workflows with Commure Sidekick";

export const Login: React.FC = () => {
  const [areTermsAccepted, setTermsAccepted] = useState(false);

  return (
    <div className="login-wrapper">
      <p className="welcome-text">{welcomeMessage}</p>
      <LoginButton
        disabled={!areTermsAccepted}
        icon={<IconGoogleMultiColor className="google-logo" size={16} />}
        loginCallback={() => {
          window.electron.openGoogleAuthWindow();
        }}
        text="Sign in with Google"
      />
      <form className="accept-commure-conditions">
        <div className="checkbox-container">
          <label className="checkbox-label">
            <input
              type="checkbox"
              onChange={() => {
                setTermsAccepted(!areTermsAccepted);
              }}
            />
            <span className="checkmark"></span>
          </label>
          <Conditions />
        </div>
      </form>
    </div>
  );
};
