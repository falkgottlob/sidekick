export function assertNotUndefined<T>(val: T | undefined): val is T {
  expect(val).not.toBeUndefined();
  return true;
}
