import React from "react";
import { Loader } from "@uikit/components";

const BASE_CLASS = "app-developer-body";

interface Props {
  isLoading?: boolean;
}

export const AppDeveloperBody: React.FC<Props> = ({ isLoading }) => {
  return <div className={BASE_CLASS}>{isLoading && <Loader />}</div>;
};
