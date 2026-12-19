// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sizeOf, sizeAfter } from "../src/q01-06-size-of";
test("問6 sizeOf", () => {
  expect(sizeOf(new Map([["a", 1]]))).toBe(1);
  expect(sizeOf(new Map())).toBe(0);
  expectTypeOf(sizeOf).parameters.toEqualTypeOf<[Map<string, number>]>();
  expectTypeOf(sizeOf).returns.toEqualTypeOf<number>();
});

test("sizeAfter の確認", () => {
  expect(
    sizeAfter(
      new Map<string, number>([
        ["b", 0],
        ["a", 2],
        ["c", 2],
      ]),
      "b",
      undefined,
    ),
  ).toBe(2);
  expect(
    sizeAfter(
      new Map<string, number>([
        ["b", 0],
        ["a", 2],
        ["c", 2],
      ]),
      "d",
      0,
    ),
  ).toBe(4);
  expect(
    sizeAfter(
      new Map<string, number>([
        ["b", 0],
        ["a", 2],
        ["c", 2],
      ]),
      "a",
      0,
    ),
  ).toBe(3);
  expectTypeOf(sizeAfter).toEqualTypeOf<
    (scores: ReadonlyMap<string, number>, name: string, value: number | undefined) => number
  >();
  const m = new Map<string, number>([
    ["a", 3],
    ["b", -2],
    ["x", 0],
  ]);
  expect(sizeAfter(m, "x", undefined)).toBe(2);
  expect(m.has("x")).toBe(true);
});
