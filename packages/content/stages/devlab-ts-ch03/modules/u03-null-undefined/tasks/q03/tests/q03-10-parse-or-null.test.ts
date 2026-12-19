// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseOrNull, parseField } from "../src/q03-10-parse-or-null";
test("問10 parseOrNull", () => {
  expect(parseOrNull("42")).toBe(42);
  expect(parseOrNull("abc")).toBeNull();
  expectTypeOf(parseOrNull).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseOrNull).returns.toEqualTypeOf<number | null>();
});

test("parseField の確認", () => {
  expect(parseField(" 0 ")).toBe(0);
  expect(parseField("  ")).toBe(null);
  expect(parseField(undefined)).toBeUndefined();
  expect(parseField("x")).toBe(null);
  expect(parseField("Infinity")).toBe(null);
  expectTypeOf(parseField).toEqualTypeOf<(text: string | undefined) => number | null | undefined>();
});
