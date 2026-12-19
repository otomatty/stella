// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { checkAge, readAge } from "../src/q05-14-check-age";
test("問14 checkAge", () => {
  expect(() => {
    checkAge(200);
  }).toThrow(RangeError);
  expect(() => {
    checkAge(-1);
  }).toThrow(RangeError);
  expect(() => {
    checkAge(30);
  }).not.toThrow();
  expectTypeOf(checkAge).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(checkAge).returns.toBeVoid();
});

test("readAge の確認", () => {
  expect(readAge(" 0 ")).toBe(0);
  expect(readAge("150")).toBe(150);
  expect(() => readAge("151")).toThrow(RangeError);
  expect(() => readAge("  ")).toThrow(TypeError);
  expect(() => readAge("12.5")).toThrow(TypeError);
  expectTypeOf(readAge).toEqualTypeOf<(text: string) => number>();
});

test("有限性と年齢の上限", () => {
  expect(() => {
    checkAge(NaN);
  }).toThrow(RangeError);
  expect(() => {
    checkAge(150);
  }).not.toThrow();
});
