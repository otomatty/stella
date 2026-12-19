// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { union } from "../src/q02-09-union";
test("問9 union", () => {
  expect([...union(new Set([1, 2]), new Set([3, 2]))]).toEqual([1, 2, 3]);
  expectTypeOf(union).parameters.toEqualTypeOf<[Set<number>, Set<number>]>();
  expectTypeOf(union).returns.toEqualTypeOf<Set<number>>();
});

test("境界と組み合わせ", () => {
  const a = new Set([3, 1, 2]);
  const b = new Set([2, 0, 3, 5]);
  expect([...union(a, b)]).toStrictEqual([3, 1, 2, 0, 5]);
  expect([...a]).toStrictEqual([3, 1, 2]);
  expect([...b]).toStrictEqual([2, 0, 3, 5]);
  expect(union(new Set(), new Set()).size).toBe(0);
});
