// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { roundTo2, growthRate } from "../src/q04-19-round-to2";
test("問19 roundTo2", () => {
  expect(roundTo2(1.234)).toBe(1.23);
  expect(roundTo2(9.876)).toBe(9.88);
  expect(roundTo2(3)).toBe(3);
  expectTypeOf(roundTo2).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(roundTo2).returns.toEqualTypeOf<number>();
});

test("growthRate の確認", () => {
  expect(growthRate(3, 4)).toBe(33.33);
  expect(growthRate(6, 2)).toBe(-66.67);
  expect(growthRate(1, 1)).toBe(0);
  expect(() => growthRate(0, 1)).toThrow(Error);
  expect(() => growthRate(Infinity, 10)).toThrow(Error);
  expect(() => growthRate(1, NaN)).toThrow(Error);
  expectTypeOf(growthRate).toEqualTypeOf<(before: number, after: number) => number>();
});
