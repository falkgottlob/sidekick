import React from "react";
import { Tag } from "@uikit/components";
import { getAppStatusTagProps } from "./helpers";
import { AppStatus } from "@sidekick/sidekick-utils";

interface AppStatusTagProps {
  status: AppStatus;
}

export const AppStatusTag: React.FC<AppStatusTagProps> = ({
  status
}): React.ReactElement => {
  return <Tag {...getAppStatusTagProps(status)} />;
};
