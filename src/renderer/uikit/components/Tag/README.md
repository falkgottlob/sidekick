# Tag

This component is the default Tag component. It can be used to create custom Tags. It is used as the base component for `StatusTag`.

## Usage

### Props

`value: string` -- the text to be displayed in the tag.

`variant?: "primary" | "secondary" | "success" | "warning" | "danger"` -- optional modifier which has semantic meaning. Modifies the background color of the tag

### Example

```tsx
<Tag variant="danger">Low oxygen</Tag>
```
