// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { minValue, spreadOf } from "../src/q04-13-min-value";
test("問13 minValue", () => {
  expect(minValue([3, 9, 2])).toBe(2);
  expect(() => minValue([])).toThrow(Error);
  expectTypeOf(minValue).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(minValue).returns.toEqualTypeOf<number>();
});

test("spreadOf の確認", () => {
  expect(spreadOf([-4, -2, -1])).toBe(3);
  expect(spreadOf([7])).toBe(0);
  expect(spreadOf([])).toBe(0);
  expectTypeOf(spreadOf).toEqualTypeOf<(numbers: readonly number[]) => number>();
});
