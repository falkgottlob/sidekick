The Checkbox component allows the user to toggle a selection. A developer can define the state, provide a label, and set a name to use it in a form.

<!-- Auto Generated Below -->


## Properties

| Property          | Attribute          | Description                                                     | Type      | Default     |
| ----------------- | ------------------ | --------------------------------------------------------------- | --------- | ----------- |
| `isChecked`       | `is-checked`       | If `true`, the checkbox is selected.                            | `boolean` | `true`      |
| `isDisabled`      | `is-disabled`      | If `true`, the user cannot interact with the checkbox.          | `boolean` | `false`     |
| `isIndeterminate` | `is-indeterminate` | If `true`, the checkbox will visually appear as indeterminate.  | `boolean` | `false`     |
| `label`           | `label`            | (optional) Checkbox label                                       | `string`  | `undefined` |
| `name`            | `name`             | The name of the control, which is submitted with the form data. | `string`  | `this.id`   |
| `value`           | `value`            | (optional) Input value                                          | `string`  | `""`        |


## Events

| Event      | Description                         | Type                                     |
| ---------- | ----------------------------------- | ---------------------------------------- |
| `skChange` | Emitted when the value has changed. | `CustomEvent<CheckboxChangeEventDetail>` |


## Shadow Parts

| Part      | Description |
| --------- | ----------- |
| `"input"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
