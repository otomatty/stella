// このファイルは書き換えないでください
import source from "../src/q05-18-merge-arrays.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { mergeArrays, mergedMean } from "../src/q05-18-merge-arrays";
test("問18 mergeArrays", () => {
  expect(mergeArrays([1, 2], [3], [])).toEqual([1, 2, 3]);
  expect(mergeArrays()).toEqual([]);
  expectTypeOf(mergeArrays).parameters.toEqualTypeOf<(readonly number[])[]>();
  expectTypeOf(mergeArrays).returns.toEqualTypeOf<number[]>();
});

test("mergedMean の確認", () => {
  expect(mergedMean(0, [0, -1], [], [3, 6])).toBe(3);
  expect(mergedMean(4, [-1, 2])).toBeUndefined();
  expect(mergedMean(0)).toBeUndefined();
  expectTypeOf(mergedMean).toEqualTypeOf<
    (lower: number, ...groups: (readonly number[])[]) => number | undefined
  >();
});

test("引数の書き方を確かめる", () => {
  expect(declaration(source, "mergeArrays").params.some((p) => p.type === "RestElement")).toBe(
    true,
  );
});
