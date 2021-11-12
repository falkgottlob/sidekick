import React from "react";

import { SkLoader } from "@commure/sidekick-components-react";

const BASE_CLASS = "app-developer-body";

interface Props {
  identifier?: string;
  isLoading?: boolean;
}

export const AppDeveloperBody: React.FC<Props> = ({
  identifier,
  isLoading
}) => {
  return (
    <div className={BASE_CLASS} id={identifier}>
      {isLoading && (
        <div data-testid="loader">
          <SkLoader />
        </div>
      )}
    </div>
  );
};
