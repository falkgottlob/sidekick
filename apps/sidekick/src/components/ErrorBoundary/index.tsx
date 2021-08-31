import React from "react";
import { Button, Icon } from "@app/uikit/components";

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
      <Icon icon="WARNING" size={100} fill="neutral-white" />
      <div className={`${BASE_CLASS}--title`}> Something went wrong</div>
      <div className={`${BASE_CLASS}--description`}>
        {errorMessage} <br />
        Please try again.
      </div>

      <Button text="Try Again" onClick={handleCancel} />
    </div>
  );
};
