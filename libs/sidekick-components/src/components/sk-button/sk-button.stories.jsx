import { h } from "@stencil/core";

export default {
  title: "Components/SkButton",
  args: {
    first: "John",
    middle: "S",
    last: "Doe"
  }
};

export const Primary = args => {
  return <sk-button {...args}></sk-button>;
};
