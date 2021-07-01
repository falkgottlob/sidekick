const bluejay = require('bluejay');

test('access to native Rust code', () => {
  expect(bluejay.sumArray([1, 2, 3])).toBe(6);
});