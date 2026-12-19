// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { nextMonthName, nextPeriods } from "../src/q07-20-next-month-name";
test("問20 nextMonthName", () => {
  expect(nextMonthName(4)).toBe("5月");
  expect(nextMonthName(12)).toBe("1月");
  expect(() => nextMonthName(0)).toThrow(Error);
  expectTypeOf(nextMonthName).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(nextMonthName).returns.toEqualTypeOf<string>();
});

test("nextPeriods の確認", () => {
  expect(
    nextPeriods([
      { year: 2025, month: 12 },
      { year: 2026, month: 1 },
    ]),
  ).toStrictEqual({ ok: true, value: ["2026年1月", "2026年2月"] });
  expect(
    nextPeriods([
      { year: 1, month: 4 },
      { year: 2, month: 0 },
      { year: 3, month: 13 },
    ]),
  ).toStrictEqual({ ok: false, error: 1 });
  expect(nextPeriods([{ year: 4, month: 1.5 }])).toStrictEqual({ ok: false, error: 0 });
  expect(nextPeriods([])).toStrictEqual({ ok: true, value: [] });
  expectTypeOf(nextPeriods).toEqualTypeOf<
    (
      periods: readonly ({ year: number } & { month: number })[],
    ) => { ok: true; value: string[] } | { ok: false; error: number }
  >();
});
