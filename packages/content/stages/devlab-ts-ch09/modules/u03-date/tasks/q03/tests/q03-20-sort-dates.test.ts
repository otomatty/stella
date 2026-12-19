// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sortDates, attendance } from "../src/q03-20-sort-dates";
test("問20 sortDates", () => {
  const dates = [new Date(2026, 3, 3), new Date(2026, 3, 1), new Date(2026, 3, 2)];
  expect(sortDates(dates).map((d) => d.getDate())).toEqual([1, 2, 3]);
  expect(dates.map((d) => d.getDate())).toEqual([3, 1, 2]);
  expectTypeOf(sortDates).parameters.toEqualTypeOf<[Date[]]>();
  expectTypeOf(sortDates).returns.toEqualTypeOf<Date[]>();
});

test("attendance の確認", () => {
  expectTypeOf(attendance).toEqualTypeOf<
    (
      events: readonly { user: string; at: Date }[],
      from: Date,
      until: Date,
    ) => Map<string, string[]>
  >();
  const a = new Date(2024, 1, 29);
  const b = new Date(2024, 2, 1);
  const c = new Date(2024, 2, 2);
  const xs = Object.freeze([
    { user: "A", at: b },
    { user: "B", at: a },
    { user: "A", at: a },
    { user: "B", at: new Date(2024, 1, 29, 23) },
    { user: "C", at: c },
    { user: "Q", at: new Date(NaN) },
  ]);
  expect([...attendance(xs, a, c)]).toStrictEqual([
    ["2024-02-29", ["B", "A"]],
    ["2024-03-01", ["A"]],
  ]);
  expect(attendance(xs, b, b).size).toBe(0);
  expect(attendance([], a, c).size).toBe(0);
  expect(a.getDate()).toBe(29);
  expect(sortDates([b, a])).toStrictEqual([a, b]);
});
