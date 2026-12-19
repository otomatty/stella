// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { startOfDay, dailyHours } from "../src/q03-16-start-of-day";
test("問16 startOfDay", () => {
  const date = new Date(2026, 3, 1, 15, 30, 10, 500);
  expect(startOfDay(date)).toEqual(new Date(2026, 3, 1));
  expect(date.getHours()).toBe(15);
  expectTypeOf(startOfDay).parameters.toEqualTypeOf<[Date]>();
  expectTypeOf(startOfDay).returns.toEqualTypeOf<Date>();
});

test("dailyHours の確認", () => {
  expectTypeOf(dailyHours).toEqualTypeOf<(dates: readonly Date[]) => Map<number, Set<number>>>();
  const a = new Date(2024, 1, 29, 23, 59, 59, 123);
  const b = new Date(2024, 2, 1, 0);
  const out = dailyHours([a, b, a, new Date(2024, 1, 29, 3)]);
  expect([...out.keys()]).toStrictEqual([new Date(2024, 1, 29).getTime(), b.getTime()]);
  expect([...(out.get(new Date(2024, 1, 29).getTime()) ?? [])]).toStrictEqual([23, 3]);
  expect(startOfDay(b)).not.toBe(b);
  expect(a.getHours()).toBe(23);
  expect(dailyHours([]).size).toBe(0);
});
