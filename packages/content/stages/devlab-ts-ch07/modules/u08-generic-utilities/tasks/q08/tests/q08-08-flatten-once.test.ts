// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { flattenOnce, flattenUnique } from "../src/q08-08-flatten-once";
test("問8 flattenOnce", () => {
  const nested: string[][] = [["a"], ["b", "c"]];
  expect(flattenOnce(nested)).toEqual(["a", "b", "c"]);
  expectTypeOf(flattenOnce(nested)).toEqualTypeOf<string[]>();
});

test("境界と組み合わせ", () => {
  expect(flattenOnce([[[1]], [[2, 3]]])).toStrictEqual([[1], [2, 3]]);
  expect(flattenOnce(Object.freeze([["a"], [], ["b", "c"]]))).toStrictEqual(["a", "b", "c"]);
  expect(flattenOnce([])).toStrictEqual([]);
});

test("flattenUnique の確認", () => {
  expect(flattenUnique([[2, 0], [2], [], [0, 4]])).toStrictEqual([2, 0, 4]);
  expect(flattenUnique([["a", "a"], ["b"]])).toStrictEqual(["a", "b"]);
  expect(flattenUnique([[undefined, undefined], [undefined]])).toStrictEqual([undefined]);
  expect(flattenUnique([])).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(flattenOnce).toEqualTypeOf<<T>(nested: readonly (readonly T[])[]) => T[]>();
  expectTypeOf(flattenOnce<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(flattenOnce<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(flattenUnique).toEqualTypeOf<<T>(groups: readonly (readonly T[])[]) => T[]>();
  expectTypeOf(flattenUnique<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(flattenUnique<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
