// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { formatJapanese, dateLabels } from "../src/q03-10-format-japanese";
test("問10 formatJapanese", () => {
  expect(formatJapanese(new Date(2026, 3, 1))).toBe("2026年4月1日（水）");
  expect(formatJapanese(new Date(2026, 11, 25))).toBe("2026年12月25日（金）");
  expectTypeOf(formatJapanese).parameters.toEqualTypeOf<[Date]>();
  expectTypeOf(formatJapanese).returns.toEqualTypeOf<string>();
});

test("dateLabels の確認", () => {
  expectTypeOf(dateLabels).toEqualTypeOf<(dates: readonly Date[]) => Map<string, number>>();
  expect([
    ...dateLabels([new Date(2026, 0, 4, 7), new Date(2026, 0, 3), new Date(2026, 0, 4, 15)]),
  ]).toStrictEqual([
    ["2026年1月4日（日）", 2],
    ["2026年1月3日（土）", 1],
  ]);
  expect(dateLabels([]).size).toBe(0);
});
