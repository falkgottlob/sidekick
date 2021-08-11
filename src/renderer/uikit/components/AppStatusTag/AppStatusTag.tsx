import React from "react";
import { AppStatus } from "@uikit/types";
import Tag from "../Tag/index";
import getValueAndModifier from "./helpers";

interface AppStatusTagProps {
  status: AppStatus;
}

const AppStatusTag: React.FC<AppStatusTagProps> = ({
  status
}): React.ReactElement => {
  return <Tag {...getValueAndModifier(status)} />;
};

export default AppStatusTag;
