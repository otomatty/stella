import { expect, test } from "vitest";
import { validateLength } from "../src/q02-02-validate-length.js";

test("最大文字数は空欄、上限の直前・ちょうど・直後で判定する", () => {
  expect(validateLength("")).toBe("");
  expect(validateLength("012345678")).toBe("");
  expect(validateLength("0123456789")).toBe("");
  expect(validateLength("0123456789 ")).toBe(
    "10文字以内で入力してください。",
  );
});
