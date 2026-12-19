// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { nth, atIndices } from "../src/q06-11-nth";
test("問11 nth", () => {
  const words: string[] = ["a", "b", "c"];
  expect(nth(words, 0)).toBe("a");
  expect(nth(words, -1)).toBe("c");
  expect(nth(words, 5)).toBeUndefined();
  expectTypeOf(nth(words, 0)).toEqualTypeOf<string | undefined>();
});

test("atIndices の確認", () => {
  expect(atIndices([1, 0], -2, -1, 1, 2, -3)).toStrictEqual([1, 0, 0, undefined, undefined]);
  expect(atIndices(["x"], 0, -1)).toStrictEqual(["x", "x"]);
  expect(atIndices([])).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(nth).toEqualTypeOf<<T>(items: readonly T[], index: number) => T | undefined>();
  expectTypeOf(nth<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(nth<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
  expectTypeOf(atIndices).toEqualTypeOf<
    <T>(items: readonly T[], ...indexes: number[]) => (T | undefined)[]
  >();
  expectTypeOf(atIndices<number>).returns.toEqualTypeOf<(number | undefined)[]>();
  expectTypeOf(atIndices<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    ({ id: number; active: boolean } | undefined)[]
  >();
});
