// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isOutOfRange, healthyReading } from "../src/q06-18-is-out-of-range";
test("問18 isOutOfRange", () => {
  expect(isOutOfRange(11, 1, 10)).toBe(true);
  expect(isOutOfRange(0, 1, 10)).toBe(true);
  expect(isOutOfRange(10, 1, 10)).toBe(false);
  expectTypeOf(isOutOfRange).parameters.toEqualTypeOf<[number, number, number]>();
  expectTypeOf(isOutOfRange).returns.toEqualTypeOf<boolean>();
});

test("healthyReading の確認", () => {
  expect(healthyReading(5, 10, 7.5, 8)).toBe(true);
  expect(healthyReading(4, 10, 7, 9)).toBe(false);
  expect(healthyReading(5, 6, 6, 8)).toBe(false);
  expect(healthyReading(NaN, 5, 2, 9)).toBe(false);
  expect(healthyReading(4, 5, 9, 4)).toBe(false);
  expect(healthyReading(3, 4, 3, Infinity)).toBe(false);
  expectTypeOf(healthyReading).toEqualTypeOf<
    (a: number, b: number, min: number, max: number) => boolean
  >();
});
