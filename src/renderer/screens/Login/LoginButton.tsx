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
  let history = useHistory();

  useEffect(() => {
    window.electron!.recieveRoute("redirect-route", (route: string) => {
      console.log("Event from Main: ", route);
      setNewRoute(route[0]);
    });
  });
  useEffect(() => {
    newRoute && history.replace(newRoute);
  }, [newRoute]);

  const startLogin = () => {
    loginCallback();
    //TODO: Handle login error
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
