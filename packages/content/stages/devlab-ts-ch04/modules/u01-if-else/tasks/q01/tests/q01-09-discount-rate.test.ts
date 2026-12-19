// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { discountRate, bill } from "../src/q01-09-discount-rate";
test("問9 discountRate", () => {
  expect(discountRate(10000)).toBe(0.1);
  expect(discountRate(6000)).toBe(0.05);
  expect(discountRate(4999)).toBe(0);
  expectTypeOf(discountRate).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(discountRate).returns.toEqualTypeOf<number>();
});

test("bill の確認", () => {
  expect(bill(5001, true)).toBe(4751);
  expect(bill(10000, true)).toBe(9000);
  expect(bill(10000, false)).toBe(10000);
  expect(bill(4999, true)).toBe(4999);
  expectTypeOf(bill).toEqualTypeOf<(total: number, member: boolean) => number>();
});
