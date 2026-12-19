// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lastOf } from "../src/q06-03-last-of";
test("問3 lastOf", () => {
  const words: string[] = ["a", "b"];
  const empty: number[] = [];
  expect(lastOf(words)).toBe("b");
  expect(lastOf(empty)).toBeUndefined();
  expectTypeOf(lastOf(words)).toEqualTypeOf<string | undefined>();
  expectTypeOf(lastOf(empty)).toEqualTypeOf<number | undefined>();
});

test("オブジェクトと境界値", () => {
  const a = { id: 1, active: false };
  const b = { id: 1, active: false };
  expect(lastOf(Object.freeze([a, b]))).toBe(b);
  expect(lastOf<string>([])).toBeUndefined();
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(lastOf).toEqualTypeOf<<T>(items: readonly T[]) => T | undefined>();
  expectTypeOf(lastOf<number>).returns.toEqualTypeOf<number | undefined>();
  expectTypeOf(lastOf<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean } | undefined
  >();
});
