// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { firstOf } from "../src/q06-02-first-of";
test("問2 firstOf", () => {
  const nums: number[] = [3, 1];
  const words: string[] = ["a"];
  expect(firstOf(nums)).toBe(3);
  expectTypeOf(firstOf(nums)).toEqualTypeOf<number | undefined>();
  expectTypeOf(firstOf(words)).toEqualTypeOf<string | undefined>();
});

test("オブジェクトと境界値", () => {
  const a = { id: 1, active: false };
  const b = { id: 1, active: false };
  expect(firstOf(Object.freeze([a, b]))).toBe(a);
  expect(firstOf<number>([])).toBeUndefined();
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(firstOf).toEqualTypeOf<<T>(items: readonly T[]) => T | undefined>();
  expectTypeOf(firstOf<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(firstOf<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
});
