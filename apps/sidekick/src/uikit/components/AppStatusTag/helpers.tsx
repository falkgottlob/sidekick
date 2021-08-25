import { AppStatus } from "@uikit/types";
import { TagProps } from "@uikit/components/Tag/Tag";

const getAppStatusTagProps = (status: AppStatus): TagProps => {
  const AppStatusTagProps: { [status in AppStatus]: TagProps } = {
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
