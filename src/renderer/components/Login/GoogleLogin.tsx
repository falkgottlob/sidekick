import React from "react";
import "./Login.scss";

const startLogin = () => {
  // @ts-ignore: Unreachable code error
  window.electron?.initiateGoogleAuth();
};

export const GoogleLogin: React.FC = () => {
  return (
    <div className="login-wrapper">
      <button className="login-button-google" onClick={startLogin}>
        Login with Google
      </button>
    </div>
  );
};
