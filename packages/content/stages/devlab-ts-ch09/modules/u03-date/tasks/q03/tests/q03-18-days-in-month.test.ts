// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { daysInMonth, workdays } from "../src/q03-18-days-in-month";
test("問18 daysInMonth", () => {
  expect(daysInMonth(2028, 2)).toBe(29);
  expect(daysInMonth(2026, 2)).toBe(28);
  expect(daysInMonth(2026, 4)).toBe(30);

  expectTypeOf(daysInMonth).parameters.toEqualTypeOf<[number, number]>();
  expectTypeOf(daysInMonth).returns.toEqualTypeOf<number>();
});

test("workdays の確認", () => {
  expectTypeOf(workdays).toEqualTypeOf<
    (year: number, month: number, closed: ReadonlySet<number>) => Map<number, number>
  >();
  expect([...workdays(2024, 2, new Set([1, 3]))]).toStrictEqual([
    [1, 4],
    [2, 4],
    [3, 4],
    [4, 4],
    [5, 4],
  ]);
  expect(workdays(2024, 2, new Set()).get(4)).toBe(5);
  expect(daysInMonth(1900, 2)).toBe(28);
  expect(daysInMonth(2000, 2)).toBe(29);
  expect(daysInMonth(2026, 12)).toBe(31);
});
