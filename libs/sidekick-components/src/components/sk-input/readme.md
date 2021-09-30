The Input component is a wrapper for custom inputs providing the label, helperText and errors.


<!-- Auto Generated Below -->


## Properties

| Property      | Attribute     | Description                                  | Type                                                                                  | Default     |
| ------------- | ------------- | -------------------------------------------- | ------------------------------------------------------------------------------------- | ----------- |
| `fit`         | `fit`         | (optional) The size adjustment of the button | `"loose" \| "tight"`                                                                  | `"tight"`   |
| `hasError`    | `has-error`   | (optional) Input error status                | `boolean`                                                                             | `false`     |
| `helperText`  | `helper-text` | (optional) Input helper text                 | `string`                                                                              | `""`        |
| `inputId`     | `input-id`    | (optional) Input checkbox id                 | `string`                                                                              | `undefined` |
| `isDisabled`  | `is-disabled` | (optional) Input disabled                    | `boolean`                                                                             | `undefined` |
| `isReadonly`  | `is-readonly` | (optional) Input readonly                    | `boolean`                                                                             | `undefined` |
| `isRequired`  | `is-required` | (optional) Input required                    | `boolean`                                                                             | `undefined` |
| `label`       | `label`       | (optional) Input label                       | `string`                                                                              | `""`        |
| `maxLength`   | `max-length`  | (optional) Input max length                  | `number`                                                                              | `undefined` |
| `minLength`   | `min-length`  | (optional) Input min length                  | `number`                                                                              | `undefined` |
| `name`        | `name`        | (optional) Input name                        | `string`                                                                              | `""`        |
| `placeholder` | `placeholder` | (optional) Input placeHolder                 | `string`                                                                              | `""`        |
| `size`        | `size`        | (optional) Input size                        | `"medium" \| "normal" \| "small"`                                                     | `"normal"`  |
| `styles`      | `styles`      | (optional) Injected CSS styles               | `string`                                                                              | `undefined` |
| `type`        | `type`        | (optional) Input type                        | `"date" \| "email" \| "hidden" \| "number" \| "password" \| "tel" \| "text" \| "url"` | `"text"`    |
| `value`       | `value`       | (optional) Input value                       | `number \| string`                                                                    | `""`        |


## Events

| Event       | Description                             | Type                                  |
| ----------- | --------------------------------------- | ------------------------------------- |
| `skBlur`    | Emitted when the input loses focus.     | `CustomEvent<void>`                   |
| `skChange`  | Emitted when the value has changed.     | `CustomEvent<InputChangeEventDetail>` |
| `skFocus`   | Emitted when the input has focus.       | `CustomEvent<void>`                   |
| `skInput`   | Emitted when a keyboard input occurred. | `CustomEvent<KeyboardEvent>`          |
| `skKeyDown` | Emitted on keydown.                     | `CustomEvent<KeyboardEvent>`          |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
