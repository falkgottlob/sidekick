import React from "react";

import { SkTag } from "@commure/sidekick-components-react";
import { AppStatus } from "@commure/sidekick-utils";

import { getAppStatusTagProps } from "./Helpers";

interface AppStatusTagProps {
  status: AppStatus;
}

export const AppStatusTag: React.FC<AppStatusTagProps> = ({
  status
}): React.ReactElement => {
  return <SkTag {...getAppStatusTagProps(status)} />;
};
