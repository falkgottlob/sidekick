import React, { useState } from "react";
import IconGoogle from "../Icons/IconGoogle";

const startLogin = () => {
  window.electron?.initiateGoogleAuth();
};

const welcomMessage = "Kickstart your clinical workflows with Commure Sidekick";
const acceptMessage = (
  <>
    To continue, click the box to agree to our
    <button className="documentation-link">
      Terms and Conditions
    </button> and <button className="documentation-link">Privacy Policy</button>
  </>
);

export const GoogleLogin: React.FC = () => {
  const [areTermsAccepted, setTermsAccepted] = useState(false);
  const handleOptionChange = () => {
    setTermsAccepted(true);
    console.log("WORKING BUTTON");
  };
  return (
    <div className="login-wrapper">
      <p className="welcome-text">{welcomMessage}</p>

      <button
        className="login-button_google"
        onClick={startLogin}
        disabled={!areTermsAccepted}
      >
        <IconGoogle size={16} className="google-logo" />
        Login with Google
      </button>

      <form className="accept-commure-conditions">
        <div className="radio">
          <label>
            <input
              className="radio_button"
              type="radio"
              value="acceptConditions"
              onChange={() => {
                handleOptionChange();
              }}
            />
            {acceptMessage}
          </label>
        </div>
      </form>
    </div>
  );
};
