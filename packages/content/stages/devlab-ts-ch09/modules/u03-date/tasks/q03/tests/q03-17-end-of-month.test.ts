// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { endOfMonth, lastWorkday } from "../src/q03-17-end-of-month";
test("問17 endOfMonth", () => {
  expect(endOfMonth(new Date(2026, 3, 15))).toEqual(new Date(2026, 3, 30));
  expect(endOfMonth(new Date(2026, 11, 1))).toEqual(new Date(2026, 11, 31));
  expectTypeOf(endOfMonth).parameters.toEqualTypeOf<[Date]>();
  expectTypeOf(endOfMonth).returns.toEqualTypeOf<Date>();
});

test("lastWorkday の確認", () => {
  expectTypeOf(lastWorkday).toEqualTypeOf<
    (date: Date, closed: ReadonlySet<number>) => Date | undefined
  >();
  const d = new Date(2026, 1, 5, 11);
  expect(lastWorkday(d, new Set([27]))).toEqual(new Date(2026, 1, 26));
  expect(lastWorkday(new Date(2024, 1, 1), new Set())).toEqual(new Date(2024, 1, 29));
  expect(lastWorkday(d, new Set(Array.from({ length: 28 }, (_, i) => i + 1)))).toBeUndefined();
  expect(d.getDate()).toBe(5);
});
