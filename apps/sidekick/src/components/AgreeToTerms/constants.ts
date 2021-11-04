import { FC } from "react";

import {
  LearningShare,
  CheckDouble,
  ModuleTree,
  UiColumns
} from "./ValueIcons";

export interface LinkProps {
  size?: "small" | "large";
}

export const ACCEPT_DEVELOPER = "Join as a Developer";

export const ACCEPT_NEW_TERMS = "Accept and Continue";

export const BASE_CLASS = "agree-to-terms";

export const DEVELOPER_PROGRAM_VALUES: Array<{ title: string; icon: FC }> = [
  {
    title: "Get your healthcare technology in front of those who need it most",
    icon: LearningShare
  },
  {
    title: "Unlock powerful integrations using Commure's APIs",
    icon: ModuleTree
  },
  {
    title:
      "Build quickly and intelligently using a best-in-class component library and Developer Kit",
    icon: UiColumns
  },
  {
    title: "Test with ease, speed, and simplicity using Sidekick",
    icon: CheckDouble
  }
];
