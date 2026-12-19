// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { union, uniqueChanges } from "../src/q08-15-union";
test("問15 union", () => {
  expect(union([1, 2], [2, 3])).toEqual([1, 2, 3]);
  expect(union(["a", "a"], [])).toEqual(["a"]);
});

test("uniqueChanges の確認", () => {
  expect(uniqueChanges([3, 1, 1, 2], [1, 4, 4, 3])).toStrictEqual([2, 4]);
  expect(uniqueChanges(["x", "x"], [])).toStrictEqual(["x"]);
  expect(uniqueChanges([], [])).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(union).toEqualTypeOf<<T>(a: readonly T[], b: readonly T[]) => T[]>();
  expectTypeOf(union<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(union<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(uniqueChanges).toEqualTypeOf<<T>(a: readonly T[], b: readonly T[]) => T[]>();
  expectTypeOf(uniqueChanges<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(uniqueChanges<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
