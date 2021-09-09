import React from "react";
import { Color } from "../../types/color.types";

import { availableIcons } from "./constants";

const colors: Color[] = ["primary-700", "success-700", "alert-600"];

export default {
  title: "Components/SkIcon",
  args: {
    icon: "APPOINTMENT",
    size: "32",
    color: "primary-700"
  },
  argTypes: {
    icon: {
      options: Object.keys(availableIcons),
      control: { type: "select" },
      description: "Icon name",
      table: {
        type: { summary: "IconName" }
      }
    },
    color: {
      options: colors,
      control: { type: "select" },
      description: "Icon Color",
      table: {
        type: { summary: "Color" }
      }
    }
  }
};

// @ts-ignore
const Default = args => <sk-icon {...args}></sk-icon>;

Default.bind({});

export { Default };
