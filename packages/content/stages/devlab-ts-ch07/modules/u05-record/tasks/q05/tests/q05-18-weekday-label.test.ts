// このファイルは書き換えないでください
import source from "../src/q05-18-weekday-label.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import {
  weekdayLabel,
  WEEKDAY_LABELS,
  type Weekday,
  type ScheduleDay,
  weekReport,
} from "../src/q05-18-weekday-label";
test("問18 weekdayLabel", () => {
  expect(weekdayLabel("wed")).toBe("水");
  expectTypeOf(WEEKDAY_LABELS).toEqualTypeOf<Record<Weekday, string>>();
  expectTypeOf(weekdayLabel).parameters.toEqualTypeOf<[Weekday]>();
  expectTypeOf(weekdayLabel).returns.toEqualTypeOf<string>();
});

test("weekReport の確認", () => {
  expect(
    weekReport({ fri: ["空"], wed: ["予備"], mon: ["朝", "昼", "予備"] }, (s) => s !== "予備"),
  ).toStrictEqual(["月: 朝、昼", "金: 空"]);
  expect(weekReport({}, () => true)).toStrictEqual([]);
  expect(weekReport({ thu: ["a"] }, () => false)).toStrictEqual([]);
  expectTypeOf<ScheduleDay>().toEqualTypeOf<Weekday>();
  expect(typeOperators(source, "ScheduleDay")).toContain("keyof");
  expect(typeOperators(source, "ScheduleDay")).toContain("typeof WEEKDAY_LABELS");
  expect(typeOperators(source, "weekReport")).toContain("ScheduleDay");
  expect(
    weekReport({ fri: ["A"], tue: ["B"], thu: ["C"], wed: ["D"], mon: ["E"] }, () => true),
  ).toStrictEqual(["月: E", "火: B", "水: D", "木: C", "金: A"]);
  expectTypeOf(weekReport).toEqualTypeOf<
    (schedule: Partial<Record<Weekday, string[]>>, include: (event: string) => boolean) => string[]
  >();
});
