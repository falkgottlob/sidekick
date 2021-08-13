import React from "react";
import { Icon, Loader } from "@uikit/components";

const BASE_CLASS = "app-developer-body";

interface Props {
  errorMessage?: string;
  isLoading?: boolean;
}

export const AppDeveloperBody: React.FC<Props> = ({
  errorMessage,
  isLoading
}) => {
  return (
    <div className={`${BASE_CLASS}`}>
      {isLoading && <Loader />}
      {!isLoading && errorMessage && (
        <div className={`${BASE_CLASS}__card`}>
          <div className={`${BASE_CLASS}__icon`}>
            <Icon icon="ERROR" size={20} fill="neutral-50" />
          </div>
          <p className={`${BASE_CLASS}__text`}>{errorMessage}</p>
        </div>
      )}
    </div>
  );
};
