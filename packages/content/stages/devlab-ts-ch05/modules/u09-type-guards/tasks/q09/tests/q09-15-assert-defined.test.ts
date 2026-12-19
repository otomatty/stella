// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { assertDefined, requireNames } from "../src/q09-15-assert-defined";
test("問15 assertDefined", () => {
  expect(() => {
    assertDefined(undefined);
  }).toThrow("値がありません");
  expect(() => {
    assertDefined("a");
  }).not.toThrow();
  expectTypeOf(assertDefined).parameters.toEqualTypeOf<[string | undefined]>();
  expectTypeOf(assertDefined).asserts.toEqualTypeOf<string>();
});

test("requireNames の確認", () => {
  expect(requireNames(["A", "", "B"])).toBe("A,,B");
  expect(requireNames(["A", "B"], "")).toBe("AB");
  expect(() => requireNames(["A", undefined])).toThrow("値がありません");
  expectTypeOf(requireNames).toEqualTypeOf<
    (names: readonly (string | undefined)[], separator?: string) => string
  >();
});
