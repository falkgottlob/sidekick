import React, { useEffect } from "react";

import { IconGoogleMultiColor } from "@app/components";
import { useStore } from "@app/StoreContext";
import { StoreKey } from "@commure/sidekick-utils";
import { useHistory } from "react-router-dom";

export const Login: React.FC = () => {
  const history = useHistory();
  const store = useStore();

  const handleOpenGoogleAuth = () => {
    if (store?.isOffline) {
      window.electron.updateElectronStoreValue(
        StoreKey.EXEC_OFFLINE_ACTION,
        true
      );
    } else {
      window.electron.openGoogleAuthView();
    }
  };

  useEffect(() => {
    if (store?.authenticatedWithGoogle) {
      history?.replace("/app-view");
    }
  }, [store, history]);

  return (
    <div className="sk-login">
      <p className="sk-login__text">
        Kickstart your clinical workflows with Commure Sidekick
      </p>
      <button className="sk-login__button" onClick={handleOpenGoogleAuth}>
        <IconGoogleMultiColor className="sk-login__button-logo" size={16} />
        Sign in with Google
      </button>
    </div>
  );
};
