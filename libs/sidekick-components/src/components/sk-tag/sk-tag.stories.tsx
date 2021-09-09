import { Color } from "../../types/color.types";
import { IconPosition } from "../../types/icon.types";
import { availableIcons } from "../sk-icon/constants";
import readme from "./readme.md";

const colors: Color[] = [
  "neutral-600",
  "neutral-white",
  "primary-700",
  "success-700",
  "alert-600"
];

const position: IconPosition[] = ["left", "right"];

export default {
  title: "Components/SkTag",
  parameters: {
    docs: {
      description: {
        component: readme
      }
    }
  },
  argTypes: {
    text: {
      control: { name: "string", required: true },
      description: "Tag text",
      table: {
        type: { summary: "string" }
      }
    },
    icon: {
      options: Object.keys(availableIcons),
      control: { type: "select" },
      description: "Icon name",
      table: {
        type: { summary: "IconName" }
      }
    },
    "background-color": {
      options: colors,
      control: { type: "select" },
      description: "Tag color",
      table: {
        type: { summary: "Color" }
      }
    },
    "text-color": {
      options: colors,
      control: { type: "select" },
      description: "Tag text color",
      table: {
        type: { summary: "Color" }
      }
    },
    "icon-position": {
      options: position,
      control: { type: "select" },
      description: "Tag icon position",
      table: {
        type: { summary: "IconPosition" }
      }
    }
  }
};
// @ts-ignore
const Template = args => <sk-tag {...args}></sk-tag>;

export const Default = Template.bind({});

Default.args = {
  text: "Hello World!"
};

export const Test = Template.bind({});

Test.args = {
  text: "Test",
  "background-color": "neutral-50",
  "text-color": "neutral-800"
};

export const Pending = Template.bind({});

Pending.args = {
  text: "Pending",
  "background-color": "primary-50",
  "text-color": "primary-500"
};

export const Approved = Template.bind({});

Approved.args = {
  text: "Approved",
  "background-color": "success-50",
  "text-color": "success-800"
};

export const Suspended = Template.bind({});

Suspended.args = {
  text: "Suspended",
  "background-color": "warning-50",
  "text-color": "neutral-800"
};

export const Rejected = Template.bind({});

Rejected.args = {
  text: "Rejected",
  "background-color": "alert-50",
  "text-color": "alert-600"
};
