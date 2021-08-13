import React, { useEffect, useState } from "react";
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
  const [newRoute, setNewRoute] = useState<string>();
  const history = useHistory();

  useEffect(() => {
    window.electron.electronToReact("redirect-route", (route: string[]) => {
      route.length && setNewRoute(route[0]);
    });
  });
  useEffect(() => {
    newRoute && history.replace(newRoute);
  }, [newRoute]);

  const startLogin = () => {
    loginCallback();
    // TODO: Handle login error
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
