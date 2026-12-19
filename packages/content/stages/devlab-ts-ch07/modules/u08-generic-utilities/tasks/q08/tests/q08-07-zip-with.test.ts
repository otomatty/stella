// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { zipWith } from "../src/q08-07-zip-with";
test("問7 zipWith", () => {
  const nums: number[] = [1, 2, 3];
  const words: string[] = ["a", "b"];
  expect(zipWith(nums, words, (n, s) => `${s}${n}`)).toEqual(["a1", "b2"]);
  expectTypeOf(zipWith(nums, words, (n, s) => s.length > n)).toEqualTypeOf<boolean[]>();
});

test("境界と組み合わせ", () => {
  const calls: unknown[] = [];
  expect(
    zipWith([undefined, 0, 2], [1, undefined], (a, b) => {
      calls.push([a, b]);
      return [a, b];
    }),
  ).toStrictEqual([
    [undefined, 1],
    [0, undefined],
  ]);
  expect(calls).toStrictEqual([
    [undefined, 1],
    [0, undefined],
  ]);
  expect(zipWith(["a"], [false, true], (s, b) => ({ s, b }))).toStrictEqual([{ s: "a", b: false }]);
  expect(zipWith([], [1], () => false)).toStrictEqual([]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(zipWith).toEqualTypeOf<
    <A, B, C>(a: readonly A[], b: readonly B[], fn: (a: A, b: B) => C) => C[]
  >();
  expectTypeOf(zipWith<number, string, boolean>).returns.toEqualTypeOf<boolean[]>();
  expectTypeOf(zipWith<{ id: number; active: boolean }, boolean, string>).returns.toEqualTypeOf<
    string[]
  >();
});
