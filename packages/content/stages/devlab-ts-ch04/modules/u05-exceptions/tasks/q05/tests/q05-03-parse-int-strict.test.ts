// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseIntStrict } from "../src/q05-03-parse-int-strict";
test("問3 parseIntStrict", () => {
  expect(parseIntStrict("42")).toBe(42);
  expect(parseIntStrict("-12")).toBe(-12);
  expect(() => parseIntStrict("1.5")).toThrow("整数ではありません: 1.5");
  expect(() => parseIntStrict("12px")).toThrow("整数ではありません: 12px");
  expectTypeOf(parseIntStrict).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseIntStrict).returns.toEqualTypeOf<number>();
});

test("数値に変換できても整数表記でないものは拒否", () => {
  expect(parseIntStrict("01")).toBe(1);
  expect(() => parseIntStrict("1.0")).toThrow(new Error("整数ではありません: 1.0"));
  expect(() => parseIntStrict("+4")).toThrow(new Error("整数ではありません: +4"));
  expect(() => parseIntStrict("3e2")).toThrow(Error);
});
