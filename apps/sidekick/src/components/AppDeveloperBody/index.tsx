import React from "react";

import { SkLoader } from "@commure/sidekick-components-react";

const BASE_CLASS = "app-developer-body";

interface Props {
  isLoading?: boolean;
}

export const AppDeveloperBody: React.FC<Props> = ({ isLoading }) => {
  return (
    <div className={BASE_CLASS}>
      {isLoading && (
        <div data-testid="loader">
          <SkLoader />
        </div>
      )}
    </div>
  );
};
