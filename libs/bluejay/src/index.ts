import ffi from "ffi-napi";
import { join } from "path";

export const { fibonacci } = ffi.Library(
  join(__dirname, "../../../", "/libs/bluejay/target/release/libbluejay"),
  {
    fibonacci: ["int", ["int"]]
  }
);
