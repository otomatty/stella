import { expect, test } from "vitest";
import { validateQuantity } from "../src/q02-03-validate-quantity.js";

test.each(["1", "5", "10", " 10 "])("数量 %j は有効", (value) => {
  expect(validateQuantity(value)).toBe("");
});

test.each(["", "   ", "0", "11", "2.5", "2個"])("数量 %j は無効", (value) => {
  expect(validateQuantity(value)).toBe(
    "数量は1〜10の整数で入力してください。",
  );
});
