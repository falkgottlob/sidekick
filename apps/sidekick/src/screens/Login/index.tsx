import React, { useEffect } from "react";

import { IconGoogleMultiColor } from "@app/components";
import { useOfflineAction } from "@app/screens/helpers";
import { useStore } from "@app/StoreContext";
import { useHistory } from "react-router-dom";

export const Login: React.FC = () => {
  const history = useHistory();
  const store = useStore();
  const [offlineProps] = useOfflineAction(() =>
    window.electron.openGoogleAuthView()
  );

  useEffect(() => {
    if (store?.authenticatedWithGoogle) {
      history?.replace("/home");
    }
  }, [store, history]);

  return (
    <div className="sk-login">
      <p className="sk-login__text">
        Kickstart your clinical workflows with Commure Sidekick
      </p>
      <button className="sk-login__button" {...offlineProps}>
        <IconGoogleMultiColor className="sk-login__button-logo" size={16} />
        Sign in with Google
      </button>
    </div>
  );
};
