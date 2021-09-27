import { FC } from "react";

import {
  ElearningShare,
  CheckDouble,
  ModuleTree,
  UiColumns
} from "./ValueIcons";

export const DEVELOPER_PROGRAM_VALUES: Array<{ title: string; icon: FC }> = [
  {
    title: "Get your healthcare technology in front of those who need it most",
    icon: ElearningShare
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
