// このファイルは書き換えないでください
import source from "../src/q06-17-ymd.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { ymd, calendarText } from "../src/q06-17-ymd";
test("問17 ymd", () => {
  expect(ymd({ year: 2026, month: 12, day: 4 })).toBe("2026-12-04");
  expectTypeOf(ymd).parameters.toEqualTypeOf<[{ year: number; month: number; day: number }]>();
  expectTypeOf(ymd).returns.toEqualTypeOf<string>();
});

test("calendarText の確認", () => {
  expect(calendarText({ year: 2000, month: 2, day: 29 })).toBe("2000-02-29");
  expect(calendarText({ year: 2024 })).toBe("2024-01-01");
  expect(() => calendarText({ year: 1900, month: 2, day: 29 })).toThrow(Error);
  expect(() => calendarText({ year: 2026, month: 4, day: 31 })).toThrow(Error);
  expect(() => calendarText({ year: 2025, month: 0 })).toThrow(Error);

  expectTypeOf(calendarText).toEqualTypeOf<
    (input: { year: number; month?: number; day?: number }) => string
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "ymd").params.filter((p) => p.type === "ObjectPattern").length,
  ).toBeGreaterThanOrEqual(1);
});
