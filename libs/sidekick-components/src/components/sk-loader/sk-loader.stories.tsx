import React from "react";
import readme from "./readme.md";

// eslint-disable-next-line import/no-default-export
export default {
  title: "Components/SkLoader",
  parameters: {
    docs: {
      description: {
        component: readme
      }
    }
  },
  argTypes: {
    size: {
      control: {
        type: "number"
      }
    },
    styles: {
      control: {
        type: "text"
      }
    }
  }
};

// @ts-ignore
const Template = args => <sk-loader {...args}></sk-loader>;

export const Default = Template.bind({});

export const WithInjectedCSSStyles = Template.bind({});

WithInjectedCSSStyles.args = {
  size: 50,
  styles: `
    .sk-loader {
      margin: 20px;
    }
  `
};
