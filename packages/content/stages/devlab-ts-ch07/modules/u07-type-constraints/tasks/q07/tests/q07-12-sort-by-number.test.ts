// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sortByNumber, ranked } from "../src/q07-12-sort-by-number";
test("問12 sortByNumber", () => {
  const words: string[] = ["ccc", "a", "bb"];
  expect(sortByNumber(words, (s) => s.length)).toEqual(["a", "bb", "ccc"]);
  expectTypeOf(sortByNumber(words, (s) => s.length)).toEqualTypeOf<string[]>();
});

test("境界と組み合わせ", () => {
  const xs = Object.freeze([
    { n: 3, k: 1 },
    { n: 1, k: 2 },
    { n: 3, k: 3 },
  ]);
  expect(sortByNumber(xs, (x) => x.n).map((x) => x.k)).toStrictEqual([2, 1, 3]);
  expect(sortByNumber([2, -1, 4], (n) => -n)).toStrictEqual([4, 2, -1]);
  expect(sortByNumber(xs, (x) => x.k)).not.toBe(xs);
});

test("ranked の確認", () => {
  expect(
    ranked(
      [
        { id: 2, name: "月" },
        { id: 1, name: "星" },
      ],
      (x) => x.id,
      "name",
      1,
    ),
  ).toStrictEqual(["星"]);
  expect(
    ranked(
      [
        { n: 1, ok: false },
        { n: 2, ok: true },
      ],
      (x) => -x.n,
      "ok",
      2,
    ),
  ).toStrictEqual([true, false]);
  expect(ranked([{ id: 1, name: "星" }], (x) => x.id, "name", 0)).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(sortByNumber).toEqualTypeOf<
    <T>(items: readonly T[], fn: (item: T) => number) => T[]
  >();
  expectTypeOf(sortByNumber<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(sortByNumber<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(ranked).toEqualTypeOf<
    <T, K extends keyof T>(
      items: readonly T[],
      score: (row: T) => number,
      field: K,
      limit: number,
    ) => T[K][]
  >();
  expectTypeOf(ranked<{ id: number; name: string }, "name">).returns.toEqualTypeOf<
    { id: number; name: string }["name"][]
  >();
  expectTypeOf(ranked<{ id: number; active: boolean }, "active">).returns.toEqualTypeOf<
    { id: number; active: boolean }["active"][]
  >();
});
