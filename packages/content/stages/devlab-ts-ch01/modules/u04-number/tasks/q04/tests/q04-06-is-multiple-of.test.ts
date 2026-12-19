// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isMultipleOf, boxesNeeded } from "../src/q04-06-is-multiple-of";
test("問6 isMultipleOf", () => {
  expect(isMultipleOf(12, 4)).toBe(true);
  expect(isMultipleOf(10, 4)).toBe(false);
  expectTypeOf(isMultipleOf).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(isMultipleOf).returns.toEqualTypeOf<boolean>();
});

test("0と負の倍数", () => {
  expect(isMultipleOf(0, 2)).toBe(true);
  expect(isMultipleOf(-12, 3)).toBe(true);
  expect(isMultipleOf(-11, 3)).toBe(false);
});

test("boxesNeeded の確認", () => {
  expect(boxesNeeded(13, 4)).toBe(4);
  expect(boxesNeeded(12, 4)).toBe(3);
  expect(boxesNeeded(0, 4)).toBe(0);
  expect(boxesNeeded(1, 6)).toBe(1);
  expectTypeOf(boxesNeeded).toEqualTypeOf<(n: number, size: number) => number>();
});
