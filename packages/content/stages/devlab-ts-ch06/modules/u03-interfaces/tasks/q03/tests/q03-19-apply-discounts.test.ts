// このファイルは書き換えないでください
import source from "../src/q03-19-apply-discounts.ts?raw";
import { contract, concrete } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import {
  type Discount,
  PercentOff,
  AmountOff,
  applyDiscounts,
  receipt,
} from "../src/q03-19-apply-discounts";

test("問19 applyDiscounts", () => {
  expect(applyDiscounts(1000, [new PercentOff(10), new AmountOff(100)])).toBe(800);
  expect(applyDiscounts(50, [new AmountOff(100)])).toBe(0);
  expect(applyDiscounts(1000, [])).toBe(1000);
  expectTypeOf(applyDiscounts).parameters.toEqualTypeOf<[number, readonly Discount[]]>();
  expectTypeOf(applyDiscounts).returns.toEqualTypeOf<number>();
});

test("receipt の確認", () => {
  expect(receipt([101, 9], new AmountOff(10), new PercentOff(10))).toStrictEqual({
    total: 81,
    saved: 29,
    lines: [81, 0],
  });
  expect(receipt([101, 9], new PercentOff(10), new AmountOff(10))).toStrictEqual({
    total: 80,
    saved: 30,
    lines: [80, 0],
  });
  expect(receipt([])).toStrictEqual({ total: 0, saved: 0, lines: [] });
  expect(receipt([21, 31], { apply: (x) => x - 1 })).toStrictEqual({
    total: 50,
    saved: 2,
    lines: [20, 30],
  });
  expectTypeOf(receipt).toEqualTypeOf<
    (
      prices: readonly number[],
      ...discounts: Discount[]
    ) => { total: number; saved: number; lines: number[] }
  >();
});

test("interface と実装・継承の宣言", () => {
  expect(contract(source, "Discount")).toBe(true);
  expect(concrete(source, "PercentOff").interfaces).toContain("Discount");
  expect(concrete(source, "AmountOff").interfaces).toContain("Discount");
});
