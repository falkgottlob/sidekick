import React from "react";
import { useHistory } from "react-router-dom";

type LoginButtonProps = {
  disabled: boolean;
  icon: React.ReactElement;
  loginCallback: () => void;
  text: string;
};
export const LoginButton: React.FC<LoginButtonProps> = ({
  disabled,
  icon,
  loginCallback,
  text
}) => {
  let history = useHistory();

  const startLogin = () => {
    loginCallback();
    //TODO: logic to handel login errors
    history.replace("/appView");
  };
  return (
    <button
      className="login-button_google"
      onClick={startLogin}
      disabled={disabled}
    >
      <div className="button-icon">{icon}</div>
      <div className="button-text">{text}</div>
    </button>
  );
};
