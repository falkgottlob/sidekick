import readme from "./readme.md";

const labelText = "Checkbox Label";

export default {
  title: "Components/SkCheckbox",
  parameters: {
    docs: {
      description: {
        component: readme
      }
    }
  },
  args: {
    label: labelText,
    "is-indeterminate": false,
    "is-checked": false,
    "is-disabled": false
  }
};

// @ts-ignore
export const Default = args => <sk-checkbox {...args}></sk-checkbox>;

Default.bind({});

Default.args = {
  label: labelText,
  "is-indeterminate": false,
  "is-checked": false,
  "is-disabled": false
};

// @ts-ignore
export const Checked = args => <sk-checkbox {...args}></sk-checkbox>;

Checked.bind({});

Checked.args = {
  label: labelText,
  "is-indeterminate": false,
  "is-checked": true,
  "is-disabled": false
};

// @ts-ignore
export const Indeterminate = args => <sk-checkbox {...args}></sk-checkbox>;

Indeterminate.bind({});

Indeterminate.args = {
  label: labelText,
  "is-indeterminate": true,
  "is-checked": false,
  "is-disabled": false
};
