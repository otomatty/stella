// このファイルは書き換えないでください
import source from "../src/q02-10-intersection.ts?raw";
import { invoked } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { intersection } from "../src/q02-10-intersection";
test("問10 intersection", () => {
  expect([...intersection(new Set([1, 2, 3]), new Set([3, 1]))]).toEqual([1, 3]);
  expect(intersection(new Set([1]), new Set([2])).size).toBe(0);
  expectTypeOf(intersection).parameters.toEqualTypeOf<[Set<number>, Set<number>]>();
  expectTypeOf(intersection).returns.toEqualTypeOf<Set<number>>();
});

test("境界と組み合わせ", () => {
  const a = new Set([3, 1, 2]);
  const b = new Set([2, 0, 3, 5]);
  expect([...intersection(a, b)]).toStrictEqual([3, 2]);
  expect([...a]).toStrictEqual([3, 1, 2]);
  expect([...b]).toStrictEqual([2, 0, 3, 5]);
  expect(intersection(new Set(), new Set()).size).toBe(0);
});

test("Set を使った重複・所属の確認", () => {
  expect(invoked(source, "intersection", "has")).toBe(true);
});
