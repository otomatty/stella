// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { intersection, commonItems } from "../src/q08-14-intersection";
test("問14 intersection", () => {
  expect(intersection([1, 2, 2, 3], [2, 3, 4])).toEqual([2, 3]);
  expect(intersection(["a"], ["b"])).toEqual([]);
});

test("commonItems の確認", () => {
  expect(
    commonItems([
      [3, 2, 3, 1],
      [1, 2, 3],
      [3, 2],
    ]),
  ).toStrictEqual([3, 2]);
  expect(commonItems([["a", "a", "b"]])).toStrictEqual(["a", "b"]);
  expect(commonItems([])).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(intersection).toEqualTypeOf<<T>(a: readonly T[], b: readonly T[]) => T[]>();
  expectTypeOf(intersection<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(intersection<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(commonItems).toEqualTypeOf<<T>(groups: readonly (readonly T[])[]) => T[]>();
  expectTypeOf(commonItems<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(commonItems<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
