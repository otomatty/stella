// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { numberOrZero } from "../src/q06-03-number-or-zero";
test("問3 numberOrZero", () => {
  expect(numberOrZero(5)).toBe(5);
  expect(numberOrZero("5")).toBe(0);
  expectTypeOf(numberOrZero).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(numberOrZero).returns.toEqualTypeOf<number>();
});

test("数値のような文字列は変換しない", () => {
  expect(numberOrZero("42")).toBe(0);
  expect(numberOrZero(NaN)).toBe(NaN);
  expect(numberOrZero(-2.5)).toBe(-2.5);
});
