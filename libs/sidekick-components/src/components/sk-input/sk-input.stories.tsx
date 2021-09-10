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
  }
};

// @ts-ignore
const Template = args => <sk-input {...args}></sk-input>;

export const Default = Template.bind({});
Default.args = {};
