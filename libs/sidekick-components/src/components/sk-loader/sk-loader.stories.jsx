import { h } from "@stencil/core";
import readme from "./readme.md";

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

const Template = args => {
  return <sk-loader {...args}></sk-loader>;
};

export const Default = Template.bind({});

export const WithInjectedCSSStyles = Template.bind({});

WithInjectedCSSStyles.args = {
  styles: `
    .sk-avatar {
      --sk-loader-size: 50px;
      --sk-loader-bg-color: gray;
      --sk-loader-path-color: red;
    }
  `
};
