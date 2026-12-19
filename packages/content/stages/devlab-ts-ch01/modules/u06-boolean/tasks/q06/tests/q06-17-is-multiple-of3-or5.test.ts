// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isMultipleOf3Or5, earnsBonus } from "../src/q06-17-is-multiple-of3-or5";
test("問17 isMultipleOf3Or5", () => {
  expect(isMultipleOf3Or5(9)).toBe(true);
  expect(isMultipleOf3Or5(10)).toBe(true);
  expect(isMultipleOf3Or5(7)).toBe(false);
  expectTypeOf(isMultipleOf3Or5).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isMultipleOf3Or5).returns.toEqualTypeOf<boolean>();
});

test("earnsBonus の確認", () => {
  expect(earnsBonus(0, 6)).toBe(true);
  expect(earnsBonus(6, 5)).toBe(true);
  expect(earnsBonus(0, 15)).toBe(false);
  expect(earnsBonus(1, 3)).toBe(false);
  expect(earnsBonus(6, -3)).toBe(false);
  expect(earnsBonus(6, 7)).toBe(false);
  expect(earnsBonus(6, 0)).toBe(false);
  expectTypeOf(earnsBonus).toEqualTypeOf<(day: number, points: number) => boolean>();
});
