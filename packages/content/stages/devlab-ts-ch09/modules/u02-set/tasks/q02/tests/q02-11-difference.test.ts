// このファイルは書き換えないでください
import source from "../src/q02-11-difference.ts?raw";
import { invoked } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { difference, removedIds } from "../src/q02-11-difference";
test("問11 difference", () => {
  expect([...difference(new Set([1, 2, 3]), new Set([2, 4]))]).toEqual([1, 3]);
  expectTypeOf(difference).parameters.toEqualTypeOf<[Set<number>, Set<number>]>();
  expectTypeOf(difference).returns.toEqualTypeOf<Set<number>>();
});

test("境界と組み合わせ", () => {
  const a = new Set([3, 1, 2]);
  const b = new Set([2, 0, 3, 5]);
  expect([...difference(a, b)]).toStrictEqual([1]);
  expect([...a]).toStrictEqual([3, 1, 2]);
  expect([...b]).toStrictEqual([2, 0, 3, 5]);
  expect(difference(new Set(), new Set()).size).toBe(0);
});

test("removedIds の確認", () => {
  expect(
    removedIds(
      new Set([3, 1, 2, 0]),
      new Set([1]),
      new Map([
        [0, ""],
        [3, "山"],
      ]),
    ),
  ).toStrictEqual(["山", ""]);
  expect(removedIds(new Set(), new Set(), new Map())).toStrictEqual([]);
  expectTypeOf(removedIds).toEqualTypeOf<
    (before: Set<number>, after: Set<number>, names: ReadonlyMap<number, string>) => string[]
  >();
});

test("Set を使った重複・所属の確認", () => {
  expect(invoked(source, "difference", "has")).toBe(true);
});
