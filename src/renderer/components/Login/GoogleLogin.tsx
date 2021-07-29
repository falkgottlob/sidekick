import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import IconGoogleMultiColor from "../Icons/IconGoogleMultiColor";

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
  let history = useHistory();
  const [areTermsAccepted, setTermsAccepted] = useState(false);

  const handleOptionChange = () => {
    areTermsAccepted ? setTermsAccepted(false) : setTermsAccepted(true);
  };
  const startLogin = () => {
    window.electron?.initiateGoogleAuth();
    history.replace("/appView");
  };
  return (
    <div className="login-wrapper">
      <p className="welcome-text">{welcomMessage}</p>

      <button
        className="login-button_google"
        onClick={startLogin}
        disabled={!areTermsAccepted}
      >
        <div>
          <IconGoogleMultiColor size={16} className="google-logo" />
          Sign in with Google
        </div>
      </button>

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
            {acceptMessage}
          </label>
        </div>
      </form>
    </div>
  );
};
