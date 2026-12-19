// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { difference, differences } from "../src/q08-13-difference";
test("問13 difference", () => {
  expect(difference([1, 2, 3], [2])).toEqual([1, 3]);
  expect(difference(["a"], ["a"])).toEqual([]);
});

test("differences の確認", () => {
  expect(differences([1, 1, 2], [2, 3, 4])).toStrictEqual({
    removed: [1, 1],
    added: [3, 4],
    kept: [2],
  });
  expect(differences(["a"], ["a"])).toStrictEqual({ removed: [], added: [], kept: ["a"] });
  expect(differences([2, 2, 1], [2])).toStrictEqual({ removed: [1], added: [], kept: [2, 2] });

  const a = { id: 1 };
  const b = { id: 1 };
  expect(difference([a, b], [b])[0]).toBe(a);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(difference).toEqualTypeOf<<T>(a: readonly T[], b: readonly T[]) => T[]>();
  expectTypeOf(difference<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(difference<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(differences).toEqualTypeOf<
    <T>(before: readonly T[], after: readonly T[]) => { removed: T[]; added: T[]; kept: T[] }
  >();
  expectTypeOf(differences<number>).returns.toEqualTypeOf<{
    removed: number[];
    added: number[];
    kept: number[];
  }>();
  expectTypeOf(differences<{ id: number; active: boolean }>).returns.toEqualTypeOf<{
    removed: { id: number; active: boolean }[];
    added: { id: number; active: boolean }[];
    kept: { id: number; active: boolean }[];
  }>();
});
