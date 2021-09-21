import readme from "./readme.md";
import { styled } from "@storybook/theming";
import { Color } from "../../types/color.types";

import { availableIcons } from "./constants";

const colors: Color[] = ["primary-700", "success-700", "alert-600"];

export default {
  title: "Components/SkIcon",
  parameters: {
    docs: {
      description: {
        component: readme
      }
    }
  },
  argTypes: {
    icon: {
      options: Object.keys(availableIcons),
      control: { type: "select" },
      description: "Icon name",
      table: {
        type: { summary: "IconName" }
      }
    },
    color: {
      options: colors,
      control: { type: "select" },
      description: "Icon Color",
      table: {
        type: { summary: "Color" }
      }
    }
  }
};

const List = styled.div({
  display: "flex",
  flexFlow: "row wrap"
});

const Item = styled.div({
  display: "inline-flex",
  flexDirection: "row",
  alignItems: "center",
  flex: "0 1 20%",
  minWidth: 120,

  padding: "0px 7.5px 20px",

  "& svg": {
    marginRight: 10,
    width: 24,
    height: 24
  }
});

const Meta = styled.div({
  color: "#333",
  fontSize: 12
});
const list = Object.keys(availableIcons).sort();

export const AllIcons = args => {
  return (
    // @ts-ignore
    <List>
      {list.map(key => (
        <Item key={key}>
          <sk-icon {...args} icon={key}></sk-icon>
          <Meta>{key}</Meta>
        </Item>
      ))}
    </List>
  );
};

AllIcons.bind({});
