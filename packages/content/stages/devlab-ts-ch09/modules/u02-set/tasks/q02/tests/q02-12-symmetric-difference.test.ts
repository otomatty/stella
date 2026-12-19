// このファイルは書き換えないでください
import source from "../src/q02-12-symmetric-difference.ts?raw";
import { invoked } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { symmetricDifference, changeList } from "../src/q02-12-symmetric-difference";
test("問12 symmetricDifference", () => {
  expect([...symmetricDifference(new Set([1, 2, 5]), new Set([2, 3]))]).toEqual([1, 5, 3]);
  expectTypeOf(symmetricDifference).parameters.toEqualTypeOf<[Set<number>, Set<number>]>();
  expectTypeOf(symmetricDifference).returns.toEqualTypeOf<Set<number>>();
});

test("境界と組み合わせ", () => {
  const a = new Set([3, 1, 2]);
  const b = new Set([2, 0, 3, 5]);
  expect([...symmetricDifference(a, b)]).toStrictEqual([1, 0, 5]);
  expect([...a]).toStrictEqual([3, 1, 2]);
  expect([...b]).toStrictEqual([2, 0, 3, 5]);
  expect(symmetricDifference(new Set(), new Set()).size).toBe(0);
});

test("changeList の確認", () => {
  expect(changeList(new Set([5, 1, 2]), new Set([4, 2]))).toStrictEqual([
    { id: 5, added: false },
    { id: 1, added: false },
    { id: 4, added: true },
  ]);
  expect(changeList(new Set([2]), new Set([2]))).toStrictEqual([]);
  expectTypeOf(changeList).toEqualTypeOf<
    (before: Set<number>, after: Set<number>) => { id: number; added: boolean }[]
  >();
});

test("Set を使った重複・所属の確認", () => {
  expect(invoked(source, "symmetricDifference", "has")).toBe(true);
});
