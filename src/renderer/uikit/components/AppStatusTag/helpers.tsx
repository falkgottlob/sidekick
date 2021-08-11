import { AppStatus } from "@uikit/types";
import * as C from "./constants";
import { TagProps } from "../Tag/Tag";

export const getValueAndModifier = (status: AppStatus): TagProps => {
  let AppStatusTagProps: { [status in AppStatus]: TagProps } = {
    draft: {
      text: C.DRAFT_VALUE,
      backgroundColor: "neutral-50",
      textColor: "neutral-800"
    },
    pending: {
      text: C.PENDING_VALUE,
      backgroundColor: "primary-50",
      textColor: "primary-500"
    },
    approved: {
      text: C.APPROVED_VALUE,
      backgroundColor: "success-50",
      textColor: "success-800"
    },
    suspended: {
      text: C.SUSPENDED_VALUE,
      backgroundColor: "warning-50",
      textColor: "neutral-800"
    },
    rejected: {
      text: C.REJECTED_VALUE,
      backgroundColor: "alert-50",
      textColor: "alert-600"
    }
  };

  return AppStatusTagProps[status];
};

export default getValueAndModifier;
