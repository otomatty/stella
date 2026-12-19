// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { splitBy } from "../src/q08-03-split-by";
test("問3 splitBy", () => {
  const nums: number[] = [1, 2, 3];
  expect(splitBy(nums, (n) => n > 1)).toEqual([[2, 3], [1]]);
  expectTypeOf(splitBy(nums, (n) => n > 1)).toEqualTypeOf<[number[], number[]]>();
});

test("境界と組み合わせ", () => {
  expect(splitBy(Object.freeze(["ab", "", "c", "cd"]), (s) => s.startsWith("c"))).toStrictEqual([
    ["c", "cd"],
    ["ab", ""],
  ]);
  expect(splitBy([{ ok: true }, { ok: false }], (x) => x.ok)).toStrictEqual([
    [{ ok: true }],
    [{ ok: false }],
  ]);
  expect(splitBy([], () => true)).toStrictEqual([[], []]);
});

test("異なる型でも引数と戻り値の対応を保つ", () => {
  expectTypeOf(splitBy).toEqualTypeOf<
    <T>(items: readonly T[], predicate: (item: T) => boolean) => [T[], T[]]
  >();
  expectTypeOf(splitBy<number>).returns.toEqualTypeOf<[number[], number[]]>();
  expectTypeOf(splitBy<string>).returns.toEqualTypeOf<[string[], string[]]>();
});
