import React from "react";
import readme from "./readme.md";

export default {
  title: "Components/SkInput",
  parameters: {
    docs: {
      description: {
        component: readme
      }
    }
  },
  argTypes: {
    type: {
      options: [
        "email",
        "hidden",
        "number",
        "password",
        "tel",
        "text",
        "date",
        "url"
      ],
      control: { type: "select" }
    },
    name: {
      control: {
        type: "text"
      }
    },
    label: {
      control: {
        type: "text"
      }
    },
    size: {
      options: ["normal", "medium", "snall"],
      control: { type: "radio" }
    },
    "helper-text": {
      control: {
        type: "text"
      }
    },
    "has-error": {
      control: {
        type: "boolean"
      }
    },
    "max-length": {
      control: {
        type: "number"
      }
    },
    "min-length": {
      control: {
        type: "number"
      }
    },
    placeholder: {
      control: {
        type: "number"
      }
    },
    "is-disabled": {
      control: {
        type: "boolean"
      }
    },
    "is-readonly": {
      control: {
        type: "boolean"
      }
    },
    "is-required": {
      control: {
        type: "boolean"
      }
    },
    value: {
      control: {
        type: "string"
      }
    },
    "input-id": {
      control: {
        type: "string"
      }
    },
    styles: {
      control: {
        type: "string"
      }
    }
  }
};

// @ts-ignore
const Template = args => <sk-input {...args}></sk-input>;

export const Default = Template.bind({});
Default.args = {
  label: "Label",
  placeholder: "Placeholder",
  "helper-text": "Optional helper text"
};

export const WithErrorStatus = Template.bind({});
WithErrorStatus.args = {
  label: "The labelText",
  placeholder: "Placeholder",
  "helper-text": "Optional error text",
  "has-error": true
};
