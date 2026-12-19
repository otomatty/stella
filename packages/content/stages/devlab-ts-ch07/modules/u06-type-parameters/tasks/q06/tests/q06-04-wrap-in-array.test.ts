// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { wrapInArray } from "../src/q06-04-wrap-in-array";
test("問4 wrapInArray", () => {
  const nums: number[] = [7];
  expect(wrapInArray("a")).toEqual(["a"]);
  expectTypeOf(wrapInArray(nums.length)).toEqualTypeOf<number[]>();
  expectTypeOf(wrapInArray(nums)).toEqualTypeOf<number[][]>();
});

test("境界と組み合わせ", () => {
  const obj = { x: "" };
  expect(wrapInArray(false)).toStrictEqual([false]);
  expect(wrapInArray(obj)[0]).toBe(obj);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(wrapInArray).toEqualTypeOf<<T>(value: T) => T[]>();
  expectTypeOf(wrapInArray<number>).returns.toEqualTypeOf<number[]>();
  expectTypeOf(wrapInArray<{ id: number; active: boolean }>).returns.toEqualTypeOf<
    { id: number; active: boolean }[]
  >();
});
