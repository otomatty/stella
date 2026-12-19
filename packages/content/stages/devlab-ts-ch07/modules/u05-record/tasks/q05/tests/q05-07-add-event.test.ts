// このファイルは書き換えないでください
import source from "../src/q05-07-add-event.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { addEvent, type Weekday, planWeek } from "../src/q05-07-add-event";
test("問7 addEvent", () => {
  const schedule: Record<Weekday, string[]> = { mon: [], tue: [], wed: [], thu: [], fri: [] };
  expect(addEvent(schedule, "mon", "会議").mon).toEqual(["会議"]);
  expect(schedule.mon).toEqual([]);
  expectTypeOf(addEvent).parameters.toEqualTypeOf<[Record<Weekday, string[]>, Weekday, string]>();
  expectTypeOf(addEvent).returns.toEqualTypeOf<Record<Weekday, string[]>>();
});

test("planWeek の確認", () => {
  expect(
    planWeek(Object.freeze({ mon: ["朝"], tue: [], wed: ["昼"], thu: [], fri: [] }), [
      ["fri", " 夕 "],
      ["fri", " "],
      ["mon", "昼"],
    ]),
  ).toStrictEqual({ mon: ["朝", "昼"], tue: [], wed: ["昼"], thu: [], fri: ["夕"] });
  expect(planWeek({ mon: ["朝"], tue: [], wed: ["昼"], thu: [], fri: [] }, [])).toStrictEqual({
    mon: ["朝"],
    tue: [],
    wed: ["昼"],
    thu: [],
    fri: [],
  });
  expectTypeOf(planWeek).toEqualTypeOf<
    (
      start: Record<Weekday, string[]>,
      changes: readonly [Weekday, string][],
    ) => Record<Weekday, string[]>
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagsaddEvent = typeOperators(source, "addEvent");
  expect(tagsaddEvent, "addEvent").toContain("Record");
});
