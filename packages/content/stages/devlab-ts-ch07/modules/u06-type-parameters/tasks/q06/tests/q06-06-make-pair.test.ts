// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { makePair } from "../src/q06-06-make-pair";
test("問6 makePair", () => {
  const nums: number[] = [1];
  const text = nums.join("");
  expect(makePair("a", 1)).toEqual(["a", 1]);
  expectTypeOf(makePair(text, nums.length)).toEqualTypeOf<[string, number]>();
});

test("境界と組み合わせ", () => {
  const a = { x: 1 };
  expect(makePair(a, false)).toStrictEqual([a, false]);
  expect(makePair(0, "")).toStrictEqual([0, ""]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(makePair).toEqualTypeOf<<A, B>(a: A, b: B) => [A, B]>();
  expectTypeOf(makePair<number, string>).returns.toEqualTypeOf<[number, string]>();
  expectTypeOf(makePair<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<
    [{ id: number; active: boolean }, boolean]
  >();
});
