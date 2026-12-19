// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { daysBetween, dailyCounts } from "../src/q03-14-days-between";
test("問14 daysBetween", () => {
  expect(daysBetween(new Date(2026, 3, 1, 23), new Date(2026, 3, 2, 1))).toBe(1);
  expect(daysBetween(new Date(2026, 3, 1), new Date(2026, 4, 1))).toBe(30);
  expect(daysBetween(new Date(2026, 3, 10), new Date(2026, 3, 1))).toBe(-9);
  expectTypeOf(daysBetween).parameters.toEqualTypeOf<[Date, Date]>();
  expectTypeOf(daysBetween).returns.toEqualTypeOf<number>();
});

test("境界と組み合わせ", () => {
  const a = new Date(2024, 1, 28, 23);
  const b = new Date(2024, 2, 1, 0);
  expect(daysBetween(a, b)).toBe(2);
  expect(daysBetween(b, a)).toBe(-2);
  expect(daysBetween(new Date(2026, 2, 7, 23), new Date(2026, 2, 9, 1))).toBe(2);
  expect(daysBetween(a, new Date(2024, 1, 28, 0))).toBe(0);
  expect(a.getHours()).toBe(23);
});

test("dailyCounts の確認", () => {
  expectTypeOf(dailyCounts).toEqualTypeOf<
    (start: Date, dates: readonly Date[]) => Map<number, number>
  >();
  const start = new Date(2024, 1, 28, 20);
  const dates = Object.freeze([
    new Date(2024, 2, 1),
    new Date(2024, 1, 28, 3),
    new Date(2024, 1, 27),
    new Date(2024, 2, 1, 11),
  ]);
  expect([...dailyCounts(start, dates)]).toEqual([
    [2, 2],
    [0, 1],
  ]);
  expect(dailyCounts(start, []).size).toBe(0);
});
