// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { positionOf, findName } from "../src/q04-10-position-of";
test("問10 positionOf", () => {
  expect(positionOf(["a", "b"], "b")).toBe(1);
  expect(positionOf(["a", "b"], "c")).toBe(-1);
  expectTypeOf(positionOf).parameters.toEqualTypeOf<[readonly string[], string]>();
  expectTypeOf(positionOf).returns.toEqualTypeOf<number>();
});

test("findName の確認", () => {
  expect(findName(["A", " Bee ", "bee"], "BEE")).toBe(1);
  expect(findName(["", "a"], "  ")).toBe(-1);
  expect(findName([], "a")).toBe(-1);
  expect(findName([" a"], "A")).toBe(0);
  expectTypeOf(findName).toEqualTypeOf<(items: readonly string[], target: string) => number>();
});
