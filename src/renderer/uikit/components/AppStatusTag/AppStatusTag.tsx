import React from "react";
import { AppStatus } from "@uikit/types";
import Tag from "../Tag/index";
import getValueAndModifier from "./helpers";

interface Props {
  appStatus: AppStatus;
}

const StatusTag: React.FC<Props> = ({ appStatus }): React.ReactElement => {
  return <Tag {...getValueAndModifier(appStatus)} />;
};

export default StatusTag;
