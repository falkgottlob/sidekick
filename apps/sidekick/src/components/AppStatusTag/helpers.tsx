import { ComponentProps } from "react";

import { SkTag } from "@commure/sidekick-components-react";
import { AppStatus } from "@commure/sidekick-utils";

type SkTagProps = ComponentProps<typeof SkTag>;

const getAppStatusTagProps = (status: AppStatus): SkTagProps => {
  const AppStatusTagProps: { [status in AppStatus]: SkTagProps } = {
    [AppStatus.DRAFT]: {
      text: AppStatus.DRAFT,
      backgroundColor: "neutral-50",
      textColor: "neutral-800"
    },
    [AppStatus.PENDING]: {
      text: AppStatus.PENDING,
      backgroundColor: "primary-50",
      textColor: "primary-500"
    },
    [AppStatus.APPROVED]: {
      text: AppStatus.APPROVED,
      backgroundColor: "success-50",
      textColor: "success-800"
    },
    [AppStatus.SUSPENDED]: {
      text: AppStatus.SUSPENDED,
      backgroundColor: "warning-50",
      textColor: "neutral-800"
    },
    [AppStatus.REJECTED]: {
      text: AppStatus.REJECTED,
      backgroundColor: "alert-50",
      textColor: "alert-600"
    }
  };

  return AppStatusTagProps[status];
};

export { getAppStatusTagProps };
