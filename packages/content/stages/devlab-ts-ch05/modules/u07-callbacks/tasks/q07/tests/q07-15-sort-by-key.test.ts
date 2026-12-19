// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sortByKey, ranked } from "../src/q07-15-sort-by-key";
test("問15 sortByKey", () => {
  expect(sortByKey(["ccc", "a", "bb"], (w) => w.length)).toEqual(["a", "bb", "ccc"]);
  expectTypeOf(sortByKey).parameters.toEqualTypeOf<[readonly string[], (w: string) => number]>();
  expectTypeOf(sortByKey).returns.toEqualTypeOf<string[]>();
});

test("長さの逆順、別のキー、同点の順序", () => {
  const xs = Object.freeze(["ax", "b", "cd", "cc"]);
  expect(sortByKey(xs, (s) => -s.length)).toStrictEqual(["ax", "cd", "cc", "b"]);
  expect(sortByKey(xs, (s) => s.charCodeAt(0))).toStrictEqual(["ax", "b", "cd", "cc"]);
  expect(sortByKey(xs, () => 0)).not.toBe(xs);
  expect(sortByKey([], () => 1)).toStrictEqual([]);
});

test("ranked の確認", () => {
  expect(ranked(["a", "bb", "cc", "d"], (s) => s.length, 2)).toStrictEqual(["bb", "cc"]);
  expect(ranked(["ab", "x"], (s) => -s.length)).toStrictEqual(["x", "ab"]);
  expect(ranked(["a"], () => 2, 0)).toStrictEqual([]);
  expectTypeOf(ranked).toEqualTypeOf<
    (words: readonly string[], key: (word: string) => number, limit?: number) => string[]
  >();
});
