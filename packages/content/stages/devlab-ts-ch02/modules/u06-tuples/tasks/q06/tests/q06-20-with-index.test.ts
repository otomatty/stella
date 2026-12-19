// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { withIndex, directory } from "../src/q06-20-with-index";
test("問20 withIndex", () => {
  expect(withIndex(["a", "b"])).toEqual([
    [0, "a"],
    [1, "b"],
  ]);
  expectTypeOf(withIndex).parameters.toEqualTypeOf<[readonly string[]]>();
  expectTypeOf(withIndex).returns.toEqualTypeOf<[number, string][]>();
});

test("directory の確認", () => {
  expect(directory(Object.freeze([" ", " Ada ", "ada", "Bee"]))).toStrictEqual([
    [2, "Ada"],
    [4, "Bee"],
  ]);
  expect(directory(["a", "A", "a", "B", " b "])).toStrictEqual([
    [1, "a"],
    [4, "B"],
  ]);
  expect(directory([])).toStrictEqual([]);
  expect(directory([" ", ""])).toStrictEqual([]);
  expectTypeOf(directory).toEqualTypeOf<(items: readonly string[]) => [number, string][]>();
});
