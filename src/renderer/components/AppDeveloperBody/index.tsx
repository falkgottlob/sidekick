import React from "react";

const BASE_CLASS = "app-developer-body";

interface Props {
  message?: string;
}

export const AppDeveloperBody: React.FC<Props> = ({ message }) => {
  return (
    <div className={`${BASE_CLASS}`}>
      <p>{message}</p>
    </div>
  );
};
