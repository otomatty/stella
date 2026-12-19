// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lastFour, type Payment, cardLabel } from "../src/q04-08-last-four";
test("問8 lastFour", () => {
  expect(lastFour({ method: "card", cardNumber: "4111111111111234" })).toBe("1234");
  expect(lastFour({ method: "cash" })).toBeUndefined();
  expectTypeOf(lastFour).parameters.toEqualTypeOf<[Payment]>();
  expectTypeOf(lastFour).returns.toEqualTypeOf<string | undefined>();
});

test("cardLabel の確認", () => {
  expect(cardLabel({ method: "card", cardNumber: "12340001" })).toBe("****0001");
  expect(cardLabel({ method: "bank", bankName: "北銀行" })).toBe("北銀行");
  expect(cardLabel({ method: "cash" })).toBe("現金");
  expectTypeOf(cardLabel).toEqualTypeOf<(payment: Payment) => string>();
});
