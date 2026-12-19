// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { formatDate, datesInOrder } from "../src/q03-08-format-date";
test("問8 formatDate", () => {
  expect(formatDate(new Date(2026, 3, 1))).toBe("2026-04-01");
  expect(formatDate(new Date(2026, 11, 25))).toBe("2026-12-25");
  expectTypeOf(formatDate).parameters.toEqualTypeOf<[Date]>();
  expectTypeOf(formatDate).returns.toEqualTypeOf<string>();
});

test("datesInOrder の確認", () => {
  expect(
    datesInOrder([new Date(2024, 1, 29, 12), new Date(2023, 11, 31), new Date(2024, 1, 29, 8)]),
  ).toStrictEqual(["2024-02-29", "2023-12-31"]);
  expect(datesInOrder([])).toStrictEqual([]);
  expectTypeOf(datesInOrder).toEqualTypeOf<(dates: readonly Date[]) => string[]>();
});
