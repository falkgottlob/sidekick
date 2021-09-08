import React from "react";
import readme from "./readme.md";

// eslint-disable-next-line import/no-default-export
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

// @ts-ignore
const Template = args => <sk-button {...args}>{args.label}</sk-button>;

export const Primary = Template.bind({});
Primary.args = {
  label: "Primary"
};

export const Secondary = Template.bind({});
Secondary.args = {
  label: "Secondary",
  variant: "secondary"
};

export const Disabled = Template.bind({});
Disabled.args = {
  label: "Disabled",
  disabled: true
};
