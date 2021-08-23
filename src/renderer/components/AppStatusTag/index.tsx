import React from "react";
import { AppStatus } from "@/renderer/types";
import { Tag } from "@uikit/components";
import { getAppStatusTagProps } from "./helpers";

interface AppStatusTagProps {
  status: AppStatus;
}

export const AppStatusTag: React.FC<AppStatusTagProps> = ({
  status
}): React.ReactElement => {
  return <Tag {...getAppStatusTagProps(status)} />;
};
