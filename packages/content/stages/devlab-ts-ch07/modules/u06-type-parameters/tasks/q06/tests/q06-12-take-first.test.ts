// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { takeFirst, splitAt } from "../src/q06-12-take-first";
test("問12 takeFirst", () => {
  const nums: number[] = [1, 2, 3];
  expect(takeFirst(nums, 2)).toEqual([1, 2]);
  expectTypeOf(takeFirst(nums, 2)).toEqualTypeOf<number[]>();
});

test("splitAt の確認", () => {
  expect(splitAt(Object.freeze([1, 2, 3]), 2)).toStrictEqual([[1, 2], [3]]);
  expect(splitAt(["a"], 0)).toStrictEqual([[], ["a"]]);
  expect(splitAt([false], 2)).toStrictEqual([[false], []]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(takeFirst).toEqualTypeOf<<T>(items: readonly T[], n: number) => T[]>();
  expectTypeOf(takeFirst<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(takeFirst<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(splitAt).toEqualTypeOf<<T>(items: readonly T[], n: number) => [T[], T[]]>();
  expectTypeOf(splitAt<number>).returns.toEqualTypeOf<[number[], number[]]>();
  expectTypeOf(splitAt<string>).returns.toEqualTypeOf<[string[], string[]]>();
});
