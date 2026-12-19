// このファイルは書き換えないでください
import source from "../src/q03-19-in-range.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { inRange, keepRange } from "../src/q03-19-in-range";
test("問19 inRange", () => {
  expect(inRange(50)).toBe(true);
  expect(inRange(150)).toBe(false);
  expect(inRange(150, 0, 200)).toBe(true);
  expectTypeOf(inRange).parameters.toEqualTypeOf<[number, number?, number?]>();
  expectTypeOf(inRange).returns.toEqualTypeOf<boolean>();
});

test("keepRange の確認", () => {
  expect(keepRange([], [-1, 0, 100, 101])).toBe(2);
  expect(keepRange([], [-1, 0, 1], undefined, 0)).toBe(1);
  expect(keepRange([], [], 1, 2)).toBe(0);
  expectTypeOf(keepRange).toEqualTypeOf<
    (target: number[], values: readonly number[], min?: number, max?: number) => number
  >();
  const dest = [4];
  expect(keepRange(dest, Object.freeze([-1, 0, 1, 2]), -1, 1)).toBe(3);
  expect(dest).toStrictEqual([4, -1, 0, 1]);
});

test("範囲に誤りがあれば追加しない", () => {
  const values = [1];
  expect(() => keepRange(values, [2], undefined, -1)).toThrow(RangeError);
  expect(() => keepRange(values, [100], 101)).toThrow(RangeError);
  expect(values).toStrictEqual([1]);
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "inRange").params.filter((p) =>
      nodes(p, "Identifier").some((id) => Object.is(id, p) && id.optional === true),
    ).length,
  ).toBe(2);
});
