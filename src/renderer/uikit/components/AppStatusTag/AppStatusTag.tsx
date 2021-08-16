import React from "react";
import { AppStatus } from "@uikit/types";
import { Tag } from "../Tag/index";
import { getAppStatusTagProps } from "./helpers";

interface AppStatusTagProps {
  status: AppStatus;
}

export const AppStatusTag: React.FC<AppStatusTagProps> = ({
  status
}): React.ReactElement => {
  return <Tag {...getAppStatusTagProps(status)} />;
};
