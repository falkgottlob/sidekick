import React from "react";
import readme from "./readme.md";

// eslint-disable-next-line import/no-default-export
export default {
  title: "Components/SkAvatar",
  parameters: {
    docs: {
      description: {
        component: readme
      }
    }
  },
  argTypes: {
    src: {
      control: {
        type: "text"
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
const Template = args => <sk-avatar {...args}></sk-avatar>;

export const Default = Template.bind({});

Default.args = {
  src: undefined
};

export const WithPhoto = Template.bind({});

WithPhoto.args = {
  src: "https://avatars.githubusercontent.com/u/39318269"
};

export const WithInjectedCSSStyles = Template.bind({});

WithInjectedCSSStyles.args = {
  src: "https://avatars.githubusercontent.com/u/39318269",
  styles: `
    .sk-avatar__img {
      border: 2px solid blue;
    }
  `
};
