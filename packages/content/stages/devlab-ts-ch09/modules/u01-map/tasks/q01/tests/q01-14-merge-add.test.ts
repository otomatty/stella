// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { mergeAdd } from "../src/q01-14-merge-add";
test("問14 mergeAdd", () => {
  const a = new Map([["x", 1]]);
  const b = new Map([
    ["x", 2],
    ["y", 3],
  ]);
  expect([...mergeAdd(a, b).entries()]).toEqual([
    ["x", 3],
    ["y", 3],
  ]);
  expect(a.get("x")).toBe(1);
  expectTypeOf(mergeAdd).parameters.toEqualTypeOf<[Map<string, number>, Map<string, number>]>();
  expectTypeOf(mergeAdd).returns.toEqualTypeOf<Map<string, number>>();
});

test("境界と組み合わせ", () => {
  const a = new Map<string, number>([
    ["b", 0],
    ["a", 2],
    ["c", 2],
  ]);
  const b = new Map<string, number>([
    ["a", 3],
    ["b", -2],
    ["x", 0],
  ]);
  expect([...mergeAdd(a, b)]).toStrictEqual([
    ["b", -2],
    ["a", 5],
    ["c", 2],
    ["x", 0],
  ]);
  expect(a.get("a")).toBe(2);
  expect(b.get("a")).toBe(3);
  expect(mergeAdd(a, a).get("a")).toBe(4);
});
