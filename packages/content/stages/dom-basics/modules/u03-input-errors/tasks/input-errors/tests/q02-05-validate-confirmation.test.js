import { expect, test } from "vitest";
import { validateConfirmation } from "../src/q02-05-validate-confirmation.js";

test("確認用の入力は大文字小文字や空白を含めて一致するかを調べる", () => {
  expect(validateConfirmation("AB", "AB")).toBe("");
  expect(validateConfirmation("", "")).toBe("");
  expect(validateConfirmation("AB", "ab")).toBe(
    "確認用の入力が一致しません。",
  );
  expect(validateConfirmation("AB", "AB ")).toBe(
    "確認用の入力が一致しません。",
  );
});
