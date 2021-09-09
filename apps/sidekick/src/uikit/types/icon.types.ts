import { Color } from "@uikit/types";

export type IconName =
  | "APPOINTMENT"
  | "ARROW_DOWN"
  | "ARROW_LEFT"
  | "ARROW_RIGHT"
  | "ARROW_UP"
  | "BILLING"
  | "CHECK"
  | "CHEVRON_DOWN"
  | "CHEVRON_LEFT"
  | "CHEVRON_RIGHT"
  | "CHEVRON_UP"
  | "CLINICAL_DATA"
  | "CLINICAL_LIST"
  | "CLOSE"
  | "CLOUD"
  | "CLOUD_CROSSED"
  | "CODE"
  | "COLLAPSE"
  | "CONTAINERS"
  | "DELETE"
  | "DETAIL"
  | "DEVTOOL"
  | "EDIT"
  | "ELLIPSIS"
  | "ERROR"
  | "ERROR_POSITIVE"
  | "EXPAND"
  | "FILTER"
  | "FISHBONE"
  | "FLAG"
  | "FULL_SCREEN_OFF"
  | "FULL_SCREEN_ON"
  | "GRAPH"
  | "HIDE"
  | "INCREASE"
  | "INFO"
  | "INLINE"
  | "KEBAB_MENU"
  | "LIST"
  | "LOG_IN"
  | "LOG_OUT"
  | "MESSAGES"
  | "MESSAGE_BUBBLE"
  | "MINUS"
  | "MINUS_CIRCLE"
  | "PATIENT"
  | "PLUS"
  | "PUSH"
  | "REFRESH"
  | "SEARCH"
  | "SETTINGS"
  | "SHOW"
  | "SORT"
  | "TABLE"
  | "TASKS"
  | "UPLOAD"
  | "VERTICAL_TABLE"
  | "WARNING"
  | "WORKSPACE";

export type IconPosition = "left" | "right";

export interface IconProps {
  icon: IconName;
  fill?: Color;
  size?: number;
}

export interface IconSVGProps {
  baseClass: string;
  size: number;
  fill: Color;
}
