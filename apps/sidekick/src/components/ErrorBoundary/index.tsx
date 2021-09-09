import React from "react";
import { SkIcon } from "@sidekick/sidekick-components-react";
import { Button } from "@app/uikit/components";

const BASE_CLASS = "error-boundary";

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
      <div className={`${BASE_CLASS}--title`}> Something went wrong</div>
      <div className={`${BASE_CLASS}--description`}>{errorMessage}</div>

      <Button text="Try Again" onClick={handleCancel} />
    </div>
  );
};
