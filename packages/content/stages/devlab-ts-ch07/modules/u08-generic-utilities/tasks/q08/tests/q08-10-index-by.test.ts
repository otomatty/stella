// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { indexBy, inOrder } from "../src/q08-10-index-by";
test("問10 indexBy", () => {
  const rows = [
    { code: "A", n: 1 },
    { code: "B", n: 2 },
    { code: "A", n: 3 },
  ];
  expect(indexBy(rows, (x) => x.code)).toEqual({ A: { code: "A", n: 3 }, B: { code: "B", n: 2 } });
  expectTypeOf(indexBy(rows, (x) => x.code)).toEqualTypeOf<
    Record<string, { code: string; n: number }>
  >();
});

test("境界と組み合わせ", () => {
  expect(indexBy([1, 2, 3], (x) => (x === 2 ? "__proto__" : "a"))).toStrictEqual({
    a: 3,
    ["__proto__"]: 2,
  });
  expect(indexBy([], () => "a")).toStrictEqual({});
});

test("inOrder の確認", () => {
  expect(inOrder([{ n: 0 }, { n: 1 }], () => "a", ["constructor", "a", "a"])).toStrictEqual([
    undefined,
    { n: 1 },
    { n: 1 },
  ]);
  expect(inOrder(["a", "b"], (x) => x, ["b", "a"])).toStrictEqual(["b", "a"]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(indexBy).toEqualTypeOf<
    <T>(items: readonly T[], keyFn: (item: T) => string) => Record<string, T>
  >();
  expectTypeOf(indexBy<number>).returns.toEqualTypeOf<Record<string, number>>();
  expectTypeOf(indexBy<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Record<string, { id: number; active: boolean }>
  >();
  expectTypeOf(inOrder).toEqualTypeOf<
    <T>(
      items: readonly T[],
      key: (item: T) => string,
      order: readonly string[],
    ) => (T | undefined)[]
  >();
  expectTypeOf(inOrder<number>).returns.toEqualTypeOf<(number | undefined)[]>();
  expectTypeOf(inOrder<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    ({ id: number; active: boolean } | undefined)[]
  >();
});
