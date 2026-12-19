// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { countPositive, paidLines } from "../src/q04-16-count-positive";
test("問16 countPositive", () => {
  expect(countPositive([3, -1, 0, 5])).toBe(2);
  expect(countPositive([])).toBe(0);
  expectTypeOf(countPositive).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(countPositive).returns.toEqualTypeOf<number>();
});

test("paidLines の確認", () => {
  expect(
    paidLines([
      { price: 3, count: 2, coupon: 5 },
      { price: 4, count: 1, coupon: 4 },
      { price: 10, count: 1 },
    ]),
  ).toBe(2);
  expect(
    paidLines([
      { price: 0, count: 1 },
      { price: 10, count: 0 },
    ]),
  ).toBe(0);
  expect(paidLines([])).toBe(0);
  expectTypeOf(paidLines).toEqualTypeOf<
    (lines: readonly { price: number; count: number; coupon?: number }[]) => number
  >();
});
