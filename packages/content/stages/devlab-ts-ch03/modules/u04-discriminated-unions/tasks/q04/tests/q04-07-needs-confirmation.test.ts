// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import {
  needsConfirmation,
  type Payment,
  confirmationText,
} from "../src/q04-07-needs-confirmation";
test("問7 needsConfirmation", () => {
  expect(needsConfirmation({ method: "cash" })).toBe(false);
  expect(needsConfirmation({ method: "bank", bankName: "みらい銀行" })).toBe(true);
  expectTypeOf(needsConfirmation).parameters.toEqualTypeOf<[Payment]>();
  expectTypeOf(needsConfirmation).returns.toEqualTypeOf<boolean>();
});

test("追加情報の値で判定が変わらない", () => {
  expect(needsConfirmation({ method: "bank", bankName: "北銀行" })).toBe(true);
  expect(needsConfirmation({ method: "card", cardNumber: "0000" })).toBe(true);
});

test("confirmationText の確認", () => {
  expect(confirmationText({ method: "card", cardNumber: "12340042" })).toBe("確認：0042");
  expect(confirmationText({ method: "bank", bankName: "朝日銀行" })).toBe("確認：朝日銀行");
  expect(confirmationText({ method: "cash" })).toBe("不要");

  expectTypeOf(confirmationText).toEqualTypeOf<(payment: Payment) => string>();
});
