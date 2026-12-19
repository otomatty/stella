// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { identity } from "../src/q06-01-identity";
test("問1 identity", () => {
  const nums: number[] = [1, 2];
  expect(identity(nums)).toBe(nums);
  expectTypeOf(identity(nums)).toEqualTypeOf<number[]>();
  expectTypeOf(identity(nums.join(""))).toEqualTypeOf<string>();
});

test("境界と組み合わせ", () => {
  const a = { id: 1 };
  expect(identity(a)).toBe(a);
  expect(identity(false)).toBe(false);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(identity).toEqualTypeOf<<T>(value: T) => T>();
  expectTypeOf(identity<number>).returns.toEqualTypeOf<number>();
  expectTypeOf(identity<{ id: number; active: boolean }>).returns.toEqualTypeOf<{
    id: number;
    active: boolean;
  }>();
});
