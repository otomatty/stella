// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { addDays } from "../src/q03-06-add-days";
test("問6 addDays", () => {
  const date = new Date(2026, 3, 30, 9);
  expect(addDays(date, 1)).toEqual(new Date(2026, 4, 1, 9));
  expect(addDays(date, -30)).toEqual(new Date(2026, 2, 31, 9));
  expect(date).toEqual(new Date(2026, 3, 30, 9));
  expectTypeOf(addDays).parameters.toEqualTypeOf<[Date, number]>();
  expectTypeOf(addDays).returns.toEqualTypeOf<Date>();
});

test("境界と組み合わせ", () => {
  const d = new Date(2024, 2, 1, 15, 16);
  expect(addDays(d, -1)).toEqual(new Date(2024, 1, 29, 15, 16));
  expect(addDays(d, 0)).not.toBe(d);
  expect(d.getDate()).toBe(1);
});
