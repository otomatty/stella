// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { averageOf, validMean } from "../src/q04-14-average-of";
test("問14 averageOf", () => {
  expect(averageOf([2, 4, 9])).toBe(5);
  expect(averageOf([])).toBe(0);
  expectTypeOf(averageOf).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(averageOf).returns.toEqualTypeOf<number>();
});

test("validMean の確認", () => {
  expect(validMean([0, 100, -1, 1, 105])).toBe(33.7);
  expect(validMean([NaN, Infinity, -1])).toBe(0);
  expect(validMean([10, 11])).toBe(10.5);
  expectTypeOf(validMean).toEqualTypeOf<(scores: readonly number[]) => number>();
});
