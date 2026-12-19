// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { onlyNumbers, finiteTotal } from "../src/q06-10-only-numbers";
test("問10 onlyNumbers", () => {
  expect(onlyNumbers([1, "2", 3])).toEqual([1, 3]);
  expect(onlyNumbers([])).toEqual([]);
  expectTypeOf(onlyNumbers).parameters.toEqualTypeOf<[readonly unknown[]]>();
  expectTypeOf(onlyNumbers).returns.toEqualTypeOf<number[]>();
});

test("finiteTotal の確認", () => {
  expect(finiteTotal([1, Infinity, NaN, "4", null, -3])).toBe(-2);
  expect(finiteTotal([])).toBe(0);
  expect(finiteTotal([false, {}])).toBe(0);
  expectTypeOf(finiteTotal).toEqualTypeOf<(values: readonly unknown[]) => number>();
});
