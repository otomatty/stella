// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { groupItems } from "../src/q08-01-group-items";
test("問1 groupItems", () => {
  const words: string[] = ["ab", "c", "de"];
  expect(groupItems(words, (s) => String(s.length))).toEqual({ "2": ["ab", "de"], "1": ["c"] });
  expectTypeOf(groupItems(words, (s) => s)).toEqualTypeOf<Record<string, string[]>>();
});

test("境界と組み合わせ", () => {
  const groups = groupItems([2, 1, 0], (n) => (n === 0 ? "__proto__" : "constructor"));
  expect(Object.keys(groups).sort()).toStrictEqual(["__proto__", "constructor"]);
  expect(groups.constructor).toStrictEqual([2, 1]);
  expect(groups.__proto__).toStrictEqual([0]);
  expect(groupItems([], () => "a")).toStrictEqual({});
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(groupItems).toEqualTypeOf<
    <T>(items: readonly T[], keyFn: (item: T) => string) => Record<string, T[]>
  >();
  expectTypeOf(groupItems<number>).returns.toEqualTypeOf<Record<string, number[]>>();
  expectTypeOf(groupItems<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    Record<string, { id: number; active: boolean }[]>
  >();
});
