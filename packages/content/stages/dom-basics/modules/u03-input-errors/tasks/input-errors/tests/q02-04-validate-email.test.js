import { expect, test } from "vitest";
import { validateEmail } from "../src/q02-04-validate-email.js";

test("メールは @ の有無だけを調べる", () => {
  expect(validateEmail("a@example.com")).toBe("");
  expect(validateEmail("@")).toBe("");
  expect(validateEmail("a.example.com")).toBe(
    "メールアドレスに@を含めてください。",
  );
  expect(validateEmail("")).toBe("メールアドレスに@を含めてください。");
});
