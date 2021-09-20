import React, { useEffect } from "react";

import { IconGoogleMultiColor } from "@app/components";
import { useStore } from "@app/storeContext";
import { useHistory } from "react-router-dom";

import { LoginButton } from "./LoginButton";

const welcomeMessage =
  "Kickstart your clinical workflows with Commure Sidekick";

export const Login: React.FC = () => {
  const history = useHistory();
  const store = useStore();

  useEffect(() => {
    if (store?.isAuthenticated) {
      history?.replace("/app-view");
    }
  }, [store, history]);
  return (
    <div className="login-wrapper">
      <p className="welcome-text">{welcomeMessage}</p>
      <LoginButton
        icon={<IconGoogleMultiColor className="google-logo" size={16} />}
        loginCallback={() => {
          window.electron.openGoogleAuthWindow();
        }}
        text="Sign in with Google"
      />
    </div>
  );
};
