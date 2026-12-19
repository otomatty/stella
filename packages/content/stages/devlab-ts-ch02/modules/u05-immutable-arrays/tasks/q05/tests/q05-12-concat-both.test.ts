// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { concatBoth, mergePositive } from "../src/q05-12-concat-both";
test("問12 concatBoth", () => {
  const a = [1, 2];
  expect(concatBoth(a, [3])).toEqual([1, 2, 3]);
  expect(a).toEqual([1, 2]);
  expectTypeOf(concatBoth).parameters.toEqualTypeOf<[readonly number[], readonly number[]]>();
  expectTypeOf(concatBoth).returns.toEqualTypeOf<number[]>();
});

test("mergePositive の確認", () => {
  expect(mergePositive(Object.freeze([2, 10, -1]), Object.freeze([0, 3, 2]))).toStrictEqual([
    10, 3, 2, 2,
  ]);
  expect(mergePositive([], [-1])).toStrictEqual([]);
  expectTypeOf(mergePositive).toEqualTypeOf<
    (a: readonly number[], b: readonly number[]) => number[]
  >();
});
