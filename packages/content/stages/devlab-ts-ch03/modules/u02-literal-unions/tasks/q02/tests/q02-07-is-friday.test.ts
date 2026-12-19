// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isFriday, type Weekday, fridayCount } from "../src/q02-07-is-friday";
test("問7 isFriday", () => {
  expect(isFriday("金")).toBe(true);
  expect(isFriday("月")).toBe(false);
  expectTypeOf(isFriday).parameters.toEqualTypeOf<[Weekday]>();
  expectTypeOf(isFriday).returns.toEqualTypeOf<boolean>();
});

test("fridayCount の確認", () => {
  expect(fridayCount(["金", "月", "金"])).toBe(2);
  expect(fridayCount(["火", "水"])).toBe(0);
  expect(fridayCount([])).toBe(0);
  expectTypeOf(fridayCount).toEqualTypeOf<(days: readonly Weekday[]) => number>();
});
