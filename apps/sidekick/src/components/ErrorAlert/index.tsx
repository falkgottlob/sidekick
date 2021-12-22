import React, { ComponentProps } from "react";

import { IconOfflineError } from "@app/components";
import { SkButton, SkIcon, SkLoader } from "@commure/sidekick-components-react";

const BASE_CLASS = "sk-error-boundary";
const OFFLINE_TITLE = "No connection";
const OFFLINE_MESSAGE =
  "We are unable to communicate with the server. Please try again later.";

interface ErrorAlertProps {
  errorMessage: string;
  errorIcon?: ComponentProps<typeof SkIcon>["icon"];
  errorTitle?: string;
  handleCancel?: () => void;
  handleTryAgain?: () => void;
  loading?: boolean;
  isOffline?: boolean;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({
  errorIcon = "WARNING",
  errorTitle = "Something went wrong",
  errorMessage,
  handleCancel,
  handleTryAgain,
  loading,
  isOffline
}) => {
  return (
    <div className={BASE_CLASS}>
      {isOffline ? (
        <IconOfflineError className={`${BASE_CLASS}__offline-icon`} />
      ) : (
        <SkIcon icon={errorIcon} size={100} color="neutral-white" />
      )}

      <div className={`${BASE_CLASS}__title`}>
        {isOffline ? OFFLINE_TITLE : errorTitle}
      </div>

      <div className={`${BASE_CLASS}__desc`}>
        {isOffline ? OFFLINE_MESSAGE : errorMessage}
      </div>

      <SkButton fit="loose" onClick={handleTryAgain}>
        {loading ? <SkLoader size={12} /> : "Try Again"}
      </SkButton>

      {!!handleCancel && (
        <SkButton variant="secondary" fit="loose" onClick={handleCancel}>
          Cancel
        </SkButton>
      )}
    </div>
  );
};
