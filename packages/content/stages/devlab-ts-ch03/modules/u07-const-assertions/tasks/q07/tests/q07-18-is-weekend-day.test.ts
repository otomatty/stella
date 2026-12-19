// このファイルは書き換えないでください
import source from "../src/q07-18-is-weekend-day.ts?raw";
import { constLiteral } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { WEEKEND, isWeekendDay, weekSummary } from "../src/q07-18-is-weekend-day";
test("問18 isWeekendDay", () => {
  expectTypeOf<typeof WEEKEND>().toEqualTypeOf<readonly ["土", "日"]>();
  expect(isWeekendDay("日")).toBe(true);
  expect(isWeekendDay("月")).toBe(false);
  expectTypeOf(isWeekendDay).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(isWeekendDay).returns.toEqualTypeOf<boolean>();
});

test("weekSummary の確認", () => {
  expect(weekSummary(["土", " 日 ", "火", null, "木曜", ""])).toStrictEqual({
    weekend: 2,
    work: 1,
    unknown: 3,
  });
  expect(weekSummary([])).toStrictEqual({ weekend: 0, work: 0, unknown: 0 });
  expect(weekSummary(["月火", "☀"])).toStrictEqual({ weekend: 0, work: 0, unknown: 2 });
  expectTypeOf(weekSummary).toEqualTypeOf<
    (days: readonly (string | null)[]) => { weekend: number; work: number; unknown: number }
  >();
});

test("指定の定数を as const で宣言する", () => {
  expect(constLiteral(source, "WEEKEND")).toBe(true);
});
