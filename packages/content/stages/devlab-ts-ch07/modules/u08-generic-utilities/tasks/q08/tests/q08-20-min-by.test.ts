// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { minBy, bestRows, type Ranked } from "../src/q08-20-min-by";
test("問20 minBy", () => {
  const words: string[] = ["abc", "a", "b"];
  expect(minBy(words, (s) => s.length)).toBe("a");
  expectTypeOf(minBy(words, (s) => s.length)).toEqualTypeOf<string | undefined>();
});

test("bestRows の確認", () => {
  const calls: number[] = [];
  const a = { id: 1, n: 0 };
  const b = { id: 2, n: 4 };
  const c = { id: 3, n: 4 };
  const xs = Object.freeze([a, b, { id: 1, n: 9 }, c, { id: 4, n: 2 }]);
  expect(
    bestRows(
      xs,
      (x) => x.id,
      (x) => {
        calls.push(x.n);
        return x.n;
      },
      { min: 2, limit: 2 },
    ),
  ).toStrictEqual([
    { item: { id: 4, n: 2 }, score: 2 },
    { item: b, score: 4 },
  ]);
  expect(calls).toStrictEqual([0, 4, 4, 2]);
  expect(
    bestRows(
      ["ab", "c", "c"],
      (s) => s,
      (s) => s.length,
      {},
    ),
  ).toStrictEqual([
    { item: "c", score: 1 },
    { item: "ab", score: 2 },
  ]);
  expect(
    bestRows(
      [0, 1],
      (x) => x,
      (x) => x,
      { limit: 0 },
    ),
  ).toStrictEqual([]);
  expect(minBy([b, c], (x) => x.n)).toBe(b);
  expect(minBy(["A"], () => Infinity)).toBe("A");
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(minBy).toEqualTypeOf<
    <T>(items: readonly T[], fn: (item: T) => number) => T | undefined
  >();
  expectTypeOf(minBy<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(minBy<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
  expectTypeOf(bestRows).toEqualTypeOf<
    <T>(
      items: readonly T[],
      key: (x: T) => string | number,
      score: (x: T) => number,
      options: Partial<{ min: number; limit: number }>,
    ) => Pick<Ranked<T>, "item" | "score">[]
  >();
  expectTypeOf(bestRows<number>).returns.toEqualTypeOf<Pick<Ranked<number>, "item" | "score">[]>();
  expectTypeOf(bestRows<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Pick<Ranked<{ id: number; active: boolean }>, "item" | "score">[]
  >();
});
