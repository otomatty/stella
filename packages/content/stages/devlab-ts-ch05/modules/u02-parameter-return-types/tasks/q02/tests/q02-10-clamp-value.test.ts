// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { clampValue, clampInPlace } from "../src/q02-10-clamp-value";
test("問10 clampValue", () => {
  expect(clampValue(15, 0, 10)).toBe(10);
  expect(clampValue(-1, 0, 10)).toBe(0);
  expectTypeOf(clampValue).parameters.toEqualTypeOf<[number, number, number]>();
  expectTypeOf(clampValue).returns.toEqualTypeOf<number>();
});

test("clampInPlace の確認", () => {
  expectTypeOf(clampInPlace).toEqualTypeOf<(values: number[], min: number, max: number) => void>();
  const arr = [-2, 3, 9];
  clampInPlace(arr, 0, 5);
  expect(arr).toStrictEqual([0, 3, 5]);
  clampInPlace(arr, 2, 2);
  expect(arr).toStrictEqual([2, 2, 2]);
});
