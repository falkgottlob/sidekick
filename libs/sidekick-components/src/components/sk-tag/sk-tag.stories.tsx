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
  args: {
    text: "Hello World!",
    icon: "APPOINTMENT"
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
const Default = args => <sk-tag {...args}></sk-tag>;

Default.bind({});

export { Default };
