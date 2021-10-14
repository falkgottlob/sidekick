type Neutrals =
  | "neutral-white"
  | "neutral-50"
  | "neutral-100"
  | "neutral-300"
  | "neutral-400"
  | "neutral-600"
  | "neutral-700"
  | "neutral-800";

type Primaries =
  | "primary-50"
  | "primary-100"
  | "primary-200"
  | "primary-300"
  | "primary-400"
  | "primary-500"
  | "primary-600"
  | "primary-700";

type Alert = "alert-50" | "alert-400" | "alert-500" | "alert-600";

type Success = "success-50" | "success-600" | "success-700" | "success-800";
type Warning = "warning-50";

export type Color = Neutrals | Primaries | Success | Warning | Alert;
