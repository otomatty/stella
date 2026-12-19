// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { swapPair } from "../src/q06-07-swap-pair";
test("問7 swapPair", () => {
  const pair: [string, number] = ["a", 1];
  expect(swapPair(pair)).toEqual([1, "a"]);
  expectTypeOf(swapPair(pair)).toEqualTypeOf<[number, string]>();
});

test("境界と組み合わせ", () => {
  const a = { x: 1 };
  expect(swapPair([a, false] as const)).toStrictEqual([false, a]);
  expect(swapPair([0, ""])).toStrictEqual(["", 0]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(swapPair).toEqualTypeOf<<A, B>(pair: readonly [A, B]) => [B, A]>();
  expectTypeOf(swapPair<number, string>).returns.toEqualTypeOf<[string, number]>();
  expectTypeOf(swapPair<{ id: number; active: boolean }, boolean>).returns.toEqualTypeOf<
    [boolean, { id: number; active: boolean }]
  >();
});
