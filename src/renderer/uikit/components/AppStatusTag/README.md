# AppStatusTag

This component is an instance of the `Tag` component and will define the status tags for sidekick apps

## Usage

### Props

`status: AppStatus` -- Use enum to determine the status of the tag `AppStatus.DRAFT`, `AppStatus.PENDING`, `AppStatus.APPROVED`, `AppStatus.SUSPENDED`, `AppStatus.REJECTED`

### Example

```tsx
<AppStatusTag status={AppStatus.SUSPENDED} />
```
