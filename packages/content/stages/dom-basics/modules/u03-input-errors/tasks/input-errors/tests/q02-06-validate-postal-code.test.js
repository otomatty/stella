import { expect, test } from "vitest";
import { validatePostalCode } from "../src/q02-06-validate-postal-code.js";

test("郵便番号は先頭の 0 を含めた半角数字 7 桁だけを通す", () => {
  expect(validatePostalCode("0123456")).toBe("");
  for (const value of [
    "",
    "   ",
    "012345",
    "01234567",
    "012-3456",
    "０１２３４５６",
    "0123456\n",
  ]) {
    expect(validatePostalCode(value)).toBe(
      "郵便番号は半角数字7桁で入力してください。",
    );
  }
});
