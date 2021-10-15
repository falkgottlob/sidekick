import React from "react";

import { SkButton, SkIcon, SkLoader } from "@commure/sidekick-components-react";

const BASE_CLASS = "sk-error-boundary";

interface ErrorAlertProps {
  errorMessage: string;
  handleCancel?: () => void;
  handleTryAgain?: () => void;
  loading?: boolean;
}

export const ErrorAlert: React.FC<ErrorAlertProps> = ({
  errorMessage,
  handleCancel,
  handleTryAgain,
  loading
}) => {
  return (
    <div className={BASE_CLASS}>
      <SkIcon icon="WARNING" size={100} color="neutral-white" />
      <div className={`${BASE_CLASS}__title`}> Something went wrong</div>
      <div className={`${BASE_CLASS}__desc`}>{errorMessage}</div>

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
