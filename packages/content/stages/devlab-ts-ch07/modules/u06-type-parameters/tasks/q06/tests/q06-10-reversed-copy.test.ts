// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { reversedCopy } from "../src/q06-10-reversed-copy";
test("問10 reversedCopy", () => {
  const nums: number[] = [1, 2, 3];
  expect(reversedCopy(nums)).toEqual([3, 2, 1]);
  expect(nums).toEqual([1, 2, 3]);
  expectTypeOf(reversedCopy(nums)).toEqualTypeOf<number[]>();
});

test("オブジェクトと境界値", () => {
  const a = { id: 1, active: false };
  const b = { id: 1, active: false };
  const input = Object.freeze([a, b]);
  const out = reversedCopy(input);
  expect(out[0]).toBe(b);
  expect(out[1]).toBe(a);
  expect(out).not.toBe(input);
  expect(reversedCopy([])).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(reversedCopy).toEqualTypeOf<<T>(items: readonly T[]) => T[]>();
  expectTypeOf(reversedCopy<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(reversedCopy<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
