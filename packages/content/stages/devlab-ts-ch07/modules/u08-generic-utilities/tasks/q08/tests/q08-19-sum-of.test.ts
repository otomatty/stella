// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { sumOf, groupTotals } from "../src/q08-19-sum-of";
test("問19 sumOf", () => {
  expect(sumOf([{ p: 100 }, { p: 50 }], (x) => x.p)).toBe(150);
  expect(sumOf([], () => 1)).toBe(0);
});

test("groupTotals の確認", () => {
  expect(
    groupTotals(
      [
        { k: "a", n: 0 },
        { k: "b", n: 2 },
        { k: "a", n: 4 },
        { k: "b", n: -2 },
      ],
      (x) => x.k,
      (x) => x.n,
      (x) => x.n !== 0,
    ),
  ).toStrictEqual([
    { key: "b", total: 0, count: 2 },
    { key: "a", total: 4, count: 1 },
  ]);
  expect(
    groupTotals(
      [1, 2, 1],
      (x) => String(x),
      (x) => x * x,
      () => true,
    ),
  ).toStrictEqual([
    { key: "1", total: 2, count: 2 },
    { key: "2", total: 4, count: 1 },
  ]);
  expect(
    groupTotals(
      [],
      () => "x",
      () => 1,
      () => true,
    ),
  ).toStrictEqual([]);

  expect(sumOf([{ n: 1 }, { n: 3 }], (x) => x.n * x.n)).toBe(10);
  expect(sumOf(["a", ""], (x) => x.length)).toBe(1);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(sumOf).toEqualTypeOf<<T>(items: readonly T[], fn: (item: T) => number) => number>();
  expectTypeOf(sumOf<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(sumOf<{ id: number; active: boolean }>).returns.toEqualTypeOf<number>();
  expectTypeOf(groupTotals).toEqualTypeOf<
    <T>(
      items: readonly T[],
      key: (x: T) => string,
      amount: (x: T) => number,
      include: (x: T) => boolean,
    ) => { key: string; total: number; count: number }[]
  >();
  expectTypeOf(groupTotals<number>).returns.toEqualTypeOf<
    { key: string; total: number; count: number }[]
  >();
  expectTypeOf(groupTotals<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { key: string; total: number; count: number }[]
  >();
});
