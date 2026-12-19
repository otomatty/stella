// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { sortByKey, uniqueSorted } from "../src/q08-05-sort-by-key";
test("問5 sortByKey", () => {
  expect(sortByKey([{ n: 2 }, { n: 1 }], (x) => x.n)).toEqual([{ n: 1 }, { n: 2 }]);
});

test("uniqueSorted の確認", () => {
  expect(
    uniqueSorted(
      Object.freeze([
        { id: 1, v: 3 },
        { id: 2, v: 1 },
        { id: 1, v: 0 },
        { id: 3, v: 1 },
      ]),
      (x) => x.id,
      (x) => x.v,
    ),
  ).toStrictEqual([
    { id: 2, v: 1 },
    { id: 3, v: 1 },
    { id: 1, v: 3 },
  ]);
  expect(
    uniqueSorted(
      [1, -1, 2, -3],
      (x) => Math.abs(x),
      (x) => -x,
    ),
  ).toStrictEqual([2, 1, -3]);
  expect(
    uniqueSorted(
      [],
      () => 1,
      () => 1,
    ),
  ).toStrictEqual([]);

  expect(sortByKey(["ab", "x", "a"], (s) => -s.length)).toStrictEqual(["ab", "x", "a"]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(sortByKey).toEqualTypeOf<
    <T>(items: readonly T[], keyFn: (item: T) => number) => T[]
  >();
  expectTypeOf(sortByKey<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(sortByKey<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(uniqueSorted).toEqualTypeOf<
    <T>(items: readonly T[], key: (item: T) => string | number, rank: (item: T) => number) => T[]
  >();
  expectTypeOf(uniqueSorted<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(uniqueSorted<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
