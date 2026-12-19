// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { expandRange, available } from "../src/q06-15-expand-range";
test("問15 expandRange", () => {
  expect(expandRange([2, 5])).toEqual([2, 3, 4, 5]);
  expect(expandRange([3, 3])).toEqual([3]);
  expectTypeOf(expandRange).parameters.toEqualTypeOf<[[number, number]]>();
  expectTypeOf(expandRange).returns.toEqualTypeOf<number[]>();
});

test("available の確認", () => {
  expect(available([5, 2], [3, 5])).toStrictEqual([2, 4]);
  expect(available([0, 0], [])).toStrictEqual([0]);
  expect(available([1, 2], [2, 1])).toStrictEqual([]);
  expectTypeOf(available).toEqualTypeOf<
    (range: [number, number], used: readonly number[]) => number[]
  >();
});
