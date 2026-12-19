// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { payAmount, totalDue } from "../src/q02-12-pay-amount";
test("問12 payAmount", () => {
  expect(payAmount({ price: 1000, coupon: 200 })).toBe(800);
  expect(payAmount({ price: 1000 })).toBe(1000);
  expectTypeOf(payAmount).parameters.toEqualTypeOf<[{ price: number; coupon?: number }]>();
  expectTypeOf(payAmount).returns.toEqualTypeOf<number>();
});

test("totalDue の確認", () => {
  expect(totalDue({ price: 800 })).toBe(1300);
  expect(totalDue({ price: 800, coupon: 100, shipping: 0 })).toBe(700);
  expect(totalDue({ price: 300, coupon: 600, shipping: 50 })).toBe(50);
  expectTypeOf(totalDue).toEqualTypeOf<
    (order: { price: number; coupon?: number; shipping?: number }) => number
  >();
});
