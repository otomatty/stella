// このファイルは書き換えないでください
import source from "../src/q05-08-busiest-day.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { busiestDay, type Weekday } from "../src/q05-08-busiest-day";
test("問8 busiestDay", () => {
  expect(busiestDay({ mon: ["a"], tue: [], wed: ["b", "c"], thu: [], fri: ["d", "e"] })).toBe(
    "wed",
  );
  expect(busiestDay({ mon: [], tue: [], wed: [], thu: [], fri: [] })).toBe("mon");
  expectTypeOf(busiestDay).parameters.toEqualTypeOf<[Record<Weekday, string[]>]>();
  expectTypeOf(busiestDay).returns.toEqualTypeOf<Weekday>();
});

test("境界と組み合わせ", () => {
  expect(busiestDay({ fri: ["f"], thu: [], wed: ["w"], tue: ["t"], mon: [] })).toBe("tue");
});

test("指定された型の作り方を確認する", () => {
  const tagsbusiestDay = typeOperators(source, "busiestDay");
  expect(tagsbusiestDay, "busiestDay").toContain("Record");
});
