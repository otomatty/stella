// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { firstItemLength, longestHead } from "../src/q06-17-first-item-length";
test("問17 firstItemLength", () => {
  expect(firstItemLength(["abc", 1])).toBe(3);
  expect(firstItemLength([1, "abc"])).toBe(0);
  expect(firstItemLength("abc")).toBe(0);
  expectTypeOf(firstItemLength).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(firstItemLength).returns.toEqualTypeOf<number>();
});

test("longestHead の確認", () => {
  expect(longestHead([1, ["ab"], ["cd", "long"], null])).toBe(1);
  expect(longestHead([["word"], ["a"]])).toBe(0);
  expect(longestHead([[], [0], [""], "x"])).toBe(null);
  expectTypeOf(longestHead).toEqualTypeOf<(rows: readonly unknown[]) => number | null>();
});
