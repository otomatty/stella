// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { maxValue, peak } from "../src/q04-12-max-value";
test("問12 maxValue", () => {
  expect(maxValue([3, 9, 2])).toBe(9);

  expectTypeOf(maxValue).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(maxValue).returns.toEqualTypeOf<number>();
});

test("負の数だけの配列と1要素の配列", () => {
  expect(maxValue(Object.freeze([-8, -5, -7]))).toBe(-5);
  expect(maxValue([-4])).toBe(-4);
  expect(() => maxValue([])).toThrow(Error);
});

test("peak の確認", () => {
  expect(peak([2, 3, 1, 3])).toStrictEqual({ max: 3, count: 2 });
  expect(peak(Object.freeze([-3, -2]))).toStrictEqual({ max: -2, count: 1 });
  expect(peak([0, 0, 0])).toStrictEqual({ max: 0, count: 3 });
  expect(() => peak([])).toThrow(Error);
  expectTypeOf(peak).toEqualTypeOf<(values: readonly number[]) => { max: number; count: number }>();
});
