// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { countItems } from "../src/q08-02-count-items";
test("問2 countItems", () => {
  expect(countItems([1, 2, 3], (n) => (n % 2 === 0 ? "偶数" : "奇数"))).toEqual({
    奇数: 2,
    偶数: 1,
  });
});

test("境界と組み合わせ", () => {
  expect(
    countItems([{ x: 1 }, { x: 0 }, { x: 1 }], (v) => (v.x === 1 ? "__proto__" : "constructor")),
  ).toStrictEqual({ ["__proto__"]: 2, constructor: 1 });
  expect(countItems([], () => "a")).toStrictEqual({});
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(countItems).toEqualTypeOf<
    <T>(items: readonly T[], keyFn: (item: T) => string) => Record<string, number>
  >();
  expectTypeOf(countItems<number>).returns.toEqualTypeOf<Record<string, number>>();
  expectTypeOf(countItems<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Record<string, number>
  >();
});
