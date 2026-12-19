// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { countByKey, countChosen } from "../src/q07-19-count-by-key";
test("問19 countByKey", () => {
  expect(countByKey(["apple", "avocado", "banana"], (w) => w.slice(0, 1))).toEqual({ a: 2, b: 1 });
  const result = countByKey([1, 2, 3], (n): "odd" | "even" => (n % 2 === 0 ? "even" : "odd"));
  expect(result).toEqual({ odd: 2, even: 1 });
  expectTypeOf(result).toEqualTypeOf<Partial<Record<"odd" | "even", number>>>();
});

test("境界と組み合わせ", () => {
  expect(countByKey(["__proto__", "constructor", "__proto__"], (s) => s)).toStrictEqual({
    ["__proto__"]: 2,
    constructor: 1,
  });
  expect(countByKey([0, 1, 2], (n) => (n === 0 ? "zero" : "other"))).toStrictEqual({
    zero: 1,
    other: 2,
  });
});

test("countChosen の確認", () => {
  expect(
    countChosen([2, 4, 7], ["odd", "other", "odd"], (n) => (n % 2 === 0 ? "even" : "odd")),
  ).toStrictEqual([
    { key: "odd", count: 1 },
    { key: "other", count: 0 },
  ]);
  expect(countChosen([{ name: "A" }, { name: "B" }], ["B", "A"], (x) => x.name)).toStrictEqual([
    { key: "B", count: 1 },
    { key: "A", count: 1 },
  ]);
  expect(countChosen([], ["constructor"], () => "x")).toStrictEqual([
    { key: "constructor", count: 0 },
  ]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(countByKey).toEqualTypeOf<
    <T, K extends string>(items: readonly T[], keyFn: (item: T) => K) => Partial<Record<K, number>>
  >();
  expectTypeOf(countByKey<number, "low" | "high">).returns.toEqualTypeOf<
    Partial<Record<"low" | "high", number>>
  >();
  expectTypeOf(countByKey<{ id: number; name: string }, string>).returns.toEqualTypeOf<
    Partial<Record<string, number>>
  >();
  expectTypeOf(countChosen).toEqualTypeOf<
    <T, K extends string>(
      rows: readonly T[],
      allowed: readonly K[],
      classify: (row: T) => K,
    ) => { key: K; count: number }[]
  >();
  expectTypeOf(countChosen<number, "a" | "b">).returns.toEqualTypeOf<
    { key: "a" | "b"; count: number }[]
  >();
  expectTypeOf(countChosen<{ id: number; name: string }, string>).returns.toEqualTypeOf<
    { key: string; count: number }[]
  >();
});
