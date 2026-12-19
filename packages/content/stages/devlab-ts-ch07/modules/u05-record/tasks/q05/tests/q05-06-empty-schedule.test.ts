// このファイルは書き換えないでください
import source from "../src/q05-06-empty-schedule.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { emptySchedule, type Weekday } from "../src/q05-06-empty-schedule";
test("問6 emptySchedule", () => {
  expect(emptySchedule()).toEqual({ mon: [], tue: [], wed: [], thu: [], fri: [] });
  expectTypeOf(emptySchedule).parameters.toEqualTypeOf<[]>();
  expectTypeOf(emptySchedule).returns.toEqualTypeOf<Record<Weekday, string[]>>();
});

test("境界と組み合わせ", () => {
  const a = emptySchedule();
  a.mon.push("予定");
  expect(a.tue).toStrictEqual([]);
  expect(emptySchedule().mon).toStrictEqual([]);
});

test("指定された型の作り方を確認する", () => {
  const tagsemptySchedule = typeOperators(source, "emptySchedule");
  expect(tagsemptySchedule, "emptySchedule").toContain("Record");
});
