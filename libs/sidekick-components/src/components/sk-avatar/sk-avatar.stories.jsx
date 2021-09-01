import { h } from "@stencil/core";
import readme from "./readme.md";

export default {
  title: "SkAvatar",
  parameters: {
    notes: readme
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

const Template = args => {
  return <sk-avatar {...args}></sk-avatar>;
};

export const Default = Template.bind({});

Default.args = {
  src: undefined
};

export const Avatar = Template.bind({});

Avatar.args = {
  src: "https://avatars.githubusercontent.com/u/39318269"
};
