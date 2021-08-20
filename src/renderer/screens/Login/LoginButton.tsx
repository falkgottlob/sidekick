import React from "react";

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
  const startLogin = () => {
    loginCallback();
  };
  return (
    <button
      className="login-button_google"
      onClick={startLogin}
      disabled={disabled}
    >
      {icon}
      {text}
    </button>
  );
};
