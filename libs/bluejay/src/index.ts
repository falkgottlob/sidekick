/*
  TODO: mocked because it's breaking on Windows. Check with Sam M. possible solutions
*/
export const fibonacci = n => {
  let i;
  const fib = [];

  fib[0] = 0;
  fib[1] = 1;
  for (i = 2; i < n; i++) {
    fib[i] = fib[i - 2] + fib[i - 1];
  }
  return fib[i - 2] + fib[i - 1];
};

/* BREAKING VERSION
  import ffi from "ffi-napi";
  import { join } from "path";

  export const { fibonacci } = ffi.Library(
    join(__dirname, "../../../", "/libs/bluejay/target/release/libbluejay"),
    {
      fibonacci: ["int", ["int"]]
    }
  );
*/
