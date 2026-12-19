// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { longer } from "../src/q07-03-longer";
test("問3 longer", () => {
  const nums: number[] = [1, 2];
  expect(longer(nums, [3])).toEqual([1, 2]);
  expect(longer("ab", "cde")).toBe("cde");
  expectTypeOf(longer(nums, nums)).toEqualTypeOf<number[]>();
});

test("境界と組み合わせ", () => {
  const a = { length: 0, id: 1 };
  const b = { length: 0, id: 2 };
  expect(longer(a, b)).toBe(a);
  expect(longer([1], [2, 3])).toStrictEqual([2, 3]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(longer).toEqualTypeOf<<T extends { length: number }>(a: T, b: T) => T>();
  expectTypeOf(longer<string>).returns.toEqualTypeOf<string>();
  expectTypeOf(longer<{ length: number; id: number }>).returns.toEqualTypeOf<{
    length: number;
    id: number;
  }>();
});
