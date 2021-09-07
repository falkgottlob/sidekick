import { h } from "@stencil/core";
import readme from "./readme.md";

export default {
  title: "Components/SkButton",
  parameters: {
    docs: {
      description: {
        component: readme
      }
    }
  },
  argTypes: {
    styles: {
      control: {
        type: "text"
      }
    }
  }
};

const Template = (args, label) => {
  return <sk-button {...args}>{label}</sk-button>;
};

export const Default = Template.bind({});
Default.label = "Default Button";
