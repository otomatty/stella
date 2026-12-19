// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isDateValue, dateKind } from "../src/q06-07-is-date-value";
test("問7 isDateValue", () => {
  expect(isDateValue(new Date())).toBe(true);
  expect(isDateValue("2026-12-01")).toBe(false);
  expectTypeOf(isDateValue).parameters.toEqualTypeOf<[unknown]>();
  expectTypeOf(isDateValue).returns.toEqualTypeOf<boolean>();
});

test("日付のような文字列と Date のインスタンスを区別する", () => {
  expect(isDateValue("2026-01-01")).toBe(false);
  expect(isDateValue(new Date(NaN))).toBe(true);
  expect(isDateValue({ getTime: () => 0 })).toBe(false);
});

test("dateKind の確認", () => {
  expect(dateKind(new Date(0))).toBe("日付");
  expect(dateKind(new Date(NaN))).toBe("無効");
  expect(dateKind("2020-01-01")).toBe("日付以外");
  expect(dateKind(null)).toBe("日付以外");
  expect(dateKind({ getTime: () => 0 })).toBe("日付以外");
  expectTypeOf(dateKind).toEqualTypeOf<(value: unknown) => "日付" | "無効" | "日付以外">();
});
