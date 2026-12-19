// このファイルは書き換えないでください
import source from "../src/q05-02-schedule.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { type Schedule } from "../src/q05-02-schedule";
test("問2 Schedule", () => {
  expectTypeOf<Schedule>().toEqualTypeOf<{
    mon: string[];
    tue: string[];
    wed: string[];
    thu: string[];
    fri: string[];
  }>();
});

test("指定された型の作り方を確認する", () => {
  const tagsSchedule = typeOperators(source, "Schedule");
  expect(tagsSchedule, "Schedule").toContain("Record");
});
