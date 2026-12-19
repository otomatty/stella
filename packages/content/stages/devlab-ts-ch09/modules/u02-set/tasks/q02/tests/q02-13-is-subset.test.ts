// このファイルは書き換えないでください
import source from "../src/q02-13-is-subset.ts?raw";
import { invoked } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isSubset, allowedGroups } from "../src/q02-13-is-subset";
test("問13 isSubset", () => {
  expect(isSubset(new Set([1, 2]), new Set([1, 2, 3]))).toBe(true);
  expect(isSubset(new Set([1, 4]), new Set([1, 2, 3]))).toBe(false);
  expect(isSubset(new Set(), new Set([1]))).toBe(true);
  expectTypeOf(isSubset).parameters.toEqualTypeOf<[Set<number>, Set<number>]>();
  expectTypeOf(isSubset).returns.toEqualTypeOf<boolean>();
});

test("境界と組み合わせ", () => {
  expect(isSubset(new Set(), new Set())).toBe(true);
  expect(isSubset(new Set([2]), new Set([1]))).toBe(false);
  expect(isSubset(new Set([3, 1]), new Set([1, 2, 3]))).toBe(true);
});

test("allowedGroups の確認", () => {
  expect(
    allowedGroups(
      new Map<string, Set<number>>([
        ["b", new Set([1, 3])],
        ["a", new Set()],
        ["c", new Set([3])],
      ]),
      new Set([3]),
    ),
  ).toStrictEqual(["a", "c"]);
  expect(allowedGroups(new Map(), new Set())).toStrictEqual([]);
  expectTypeOf(allowedGroups).toEqualTypeOf<
    (groups: ReadonlyMap<string, Set<number>>, ids: Set<number>) => string[]
  >();
});

test("Set を使った重複・所属の確認", () => {
  expect(invoked(source, "isSubset", "has")).toBe(true);
});
