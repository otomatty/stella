// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isSameDay, hoursOn } from "../src/q03-12-is-same-day";
test("問12 isSameDay", () => {
  expect(isSameDay(new Date(2026, 3, 1, 9), new Date(2026, 3, 1, 23))).toBe(true);
  expect(isSameDay(new Date(2026, 3, 1), new Date(2026, 4, 1))).toBe(false);
  expect(isSameDay(new Date(2026, 3, 1), new Date(2027, 3, 1))).toBe(false);
  expectTypeOf(isSameDay).parameters.toEqualTypeOf<[Date, Date]>();
  expectTypeOf(isSameDay).returns.toEqualTypeOf<boolean>();
});

test("hoursOn の確認", () => {
  expect(
    hoursOn(
      [
        new Date(2026, 3, 1, 12),
        new Date(2026, 3, 1, 2),
        new Date(2026, 3, 1, 2, 59),
        new Date(2025, 3, 1, 7),
      ],
      new Date(2026, 3, 1),
    ),
  ).toStrictEqual([2, 12]);
  expect(hoursOn([], new Date(2026, 0, 1))).toStrictEqual([]);
  expectTypeOf(hoursOn).toEqualTypeOf<(dates: readonly Date[], day: Date) => number[]>();
});
