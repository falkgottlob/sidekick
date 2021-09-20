import React from "react";

import { SkButton, SkIcon } from "@commure/sidekick-components-react";

const BASE_CLASS = "sk-error-boundary";

interface ErrorBoundaryProps {
  errorMessage: string;
  handleCancel: () => void;
}

export const ErrorBoundary: React.FC<ErrorBoundaryProps> = ({
  errorMessage,
  handleCancel
}) => {
  return (
    <div className={BASE_CLASS}>
      <SkIcon icon="WARNING" size={100} color="neutral-white" />
      <div className={`${BASE_CLASS}__title`}> Something went wrong</div>
      <div className={`${BASE_CLASS}__desc`}>{errorMessage}</div>

      <SkButton fit="loose" onClick={handleCancel}>
        Try Again
      </SkButton>
    </div>
  );
};
