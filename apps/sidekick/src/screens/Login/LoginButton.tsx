import React from "react";

type LoginButtonProps = {
  icon: React.ReactElement;
  loginCallback: () => void;
  text: string;
};
export const LoginButton: React.FC<LoginButtonProps> = ({
  icon,
  loginCallback,
  text
}) => {
  const startLogin = () => {
    loginCallback();
  };
  return (
    <button className="login-button_google" onClick={startLogin}>
      {icon}
      {text}
    </button>
  );
};
