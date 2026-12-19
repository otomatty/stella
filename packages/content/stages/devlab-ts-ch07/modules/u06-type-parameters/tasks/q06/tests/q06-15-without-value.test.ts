// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { withoutValue, removeEach } from "../src/q06-15-without-value";
test("問15 withoutValue", () => {
  const nums: number[] = [1, 2, 1];
  expect(withoutValue(nums, 1)).toEqual([2]);
  expectTypeOf(withoutValue(nums, 1)).toEqualTypeOf<number[]>();
});

test("removeEach の確認", () => {
  expect(removeEach(Object.freeze([1, 2, 1, 3]), 1, 3)).toStrictEqual([2]);
  expect(removeEach(["", "a", ""], "")).toStrictEqual(["a"]);

  const xs = [false];
  expect(removeEach(xs)).not.toBe(xs);
  const a = { id: 1 };
  const b = { id: 1 };
  expect(withoutValue([a, b], a)[0]).toBe(b);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(withoutValue).toEqualTypeOf<<T>(items: readonly T[], value: T) => T[]>();
  expectTypeOf(withoutValue<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(withoutValue<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(removeEach).toEqualTypeOf<<T>(items: readonly T[], ...targets: T[]) => T[]>();
  expectTypeOf(removeEach<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(removeEach<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
