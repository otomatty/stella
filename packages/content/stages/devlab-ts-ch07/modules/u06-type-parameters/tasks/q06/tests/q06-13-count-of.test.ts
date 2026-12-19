// このファイルは書き換えないでください
import { expectTypeOf, expect, test } from "vitest";
import { countOf } from "../src/q06-13-count-of";
test("問13 countOf", () => {
  const words: string[] = ["a", "b", "a"];
  expect(countOf(words, "a")).toBe(2);
  expect(countOf([1, 2, 1], 1)).toBe(2);
  const call = () => {
    // @ts-expect-error 文字列の配列に数値は探せない
    countOf(words, 1);
  };
  expect(typeof call).toBe("function");
});

test("オブジェクトと境界値", () => {
  const a = { id: 1, active: false };
  const b = { id: 1, active: false };
  expect(countOf([a, b, a], a)).toBe(2);
  expect(countOf([], a)).toBe(0);
  expect(countOf([0, 1, 0], 0)).toBe(2);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(countOf).toEqualTypeOf<<T>(items: readonly T[], target: T) => number>();
  expectTypeOf(countOf<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(countOf<{ id: number; active: boolean }>).returns.toEqualTypeOf<number>();
});
