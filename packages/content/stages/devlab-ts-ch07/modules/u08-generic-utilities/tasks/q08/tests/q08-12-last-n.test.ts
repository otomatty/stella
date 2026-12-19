// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { lastN, recent } from "../src/q08-12-last-n";
test("問12 lastN", () => {
  const nums: number[] = [1, 2, 3];
  expect(lastN(nums, 2)).toEqual([2, 3]);
  expect(lastN(nums, 0)).toEqual([]);
  expect(lastN(nums, 5)).toEqual([1, 2, 3]);
  expectTypeOf(lastN(nums, 1)).toEqualTypeOf<number[]>();
});

test("recent の確認", () => {
  expect(recent(Object.freeze([1, 2, 3, 4, 5, 6]), (n) => n % 2 === 1, 2)).toStrictEqual([5, 3]);
  expect(recent(["x", "a"], () => true, 0)).toStrictEqual([]);
  expect(recent([false, true], (x) => !x, 3)).toStrictEqual([false]);
  expect(() => recent([1, 2], () => true, 1.5)).toThrow(RangeError);

  let calls = 0;
  expect(() =>
    recent(
      [1],
      () => {
        calls++;
        return true;
      },
      NaN,
    ),
  ).toThrow(RangeError);
  expect(calls).toBe(0);
  expect(lastN(["x", "y"], -1)).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(lastN).toEqualTypeOf<<T>(items: readonly T[], n: number) => T[]>();
  expectTypeOf(lastN<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(lastN<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
  expectTypeOf(recent).toEqualTypeOf<
    <T>(items: readonly T[], accept: (x: T) => boolean, n: number) => T[]
  >();
  expectTypeOf(recent<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(recent<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
