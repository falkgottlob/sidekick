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
    "aria-label": {
      control: {
        type: "text"
      }
    },
    fit: {
      options: ["loose", "tight"],
      control: { type: "radio" }
    },
    href: {
      control: {
        type: "text"
      }
    },
    "icon-position": {
      options: ["primary", "secondary"],
      control: { type: "radio" }
    },
    "is-disabled": {
      control: { type: "boolean" }
    },
    "is-download": {
      control: { type: "boolean" }
    },
    "is-icon-only": {
      control: { type: "boolean" }
    },
    "is-on-primary": {
      control: { type: "boolean" }
    },
    size: {
      options: ["small", "large"],
      control: { type: "radio" }
    },
    styles: {
      control: {
        type: "text"
      }
    },
    target: {
      control: {
        type: "text"
      }
    },
    type: {
      options: ["button", "reset", "submit"],
      control: { type: "select" }
    },
    variant: {
      options: ["primary", "secondary"],
      control: { type: "radio" }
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
  "is-disabled": true
};
