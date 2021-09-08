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
  styles: `
    .sk-loader {
      --sk-loader-size: 50px;
      --sk-loader-bg-color: #f5f5dc;
      --sk-loader-path-color: #a52a2a;
    }
  `
};
