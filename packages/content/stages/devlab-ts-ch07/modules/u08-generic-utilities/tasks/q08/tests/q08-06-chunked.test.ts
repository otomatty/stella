// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { chunked } from "../src/q08-06-chunked";
test("問6 chunked", () => {
  const words: string[] = ["a", "b", "c"];
  expect(chunked(words, 2)).toEqual([["a", "b"], ["c"]]);
  expect(() => chunked(words, 0)).toThrow(Error);
  expectTypeOf(chunked(words, 2)).toEqualTypeOf<string[][]>();
});

test("境界と組み合わせ", () => {
  expect(chunked(Object.freeze([0, 1, 2, 3]), 2)).toStrictEqual([
    [0, 1],
    [2, 3],
  ]);
  expect(() => chunked([1, 2], 1.5)).toThrow(Error);
  expect(chunked([], 1)).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(chunked).toEqualTypeOf<<T>(items: readonly T[], size: number) => T[][]>();
  expectTypeOf(chunked<number>).returns.toEqualTypeOf<number[][]>();
  expectTypeOf(chunked<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[][]
  >();
});
