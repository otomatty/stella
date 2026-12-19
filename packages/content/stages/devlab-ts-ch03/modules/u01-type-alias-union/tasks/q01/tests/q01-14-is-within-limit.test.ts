// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { isWithinLimit, type Limit, withinCount } from "../src/q01-14-is-within-limit";
test("問14 isWithinLimit", () => {
  expectTypeOf<Limit>().toEqualTypeOf<number | "無制限">();
  expect(isWithinLimit(5, 3)).toBe(false);
  expect(isWithinLimit(3, 3)).toBe(true);
  expect(isWithinLimit(999, "無制限")).toBe(true);
  expectTypeOf(isWithinLimit).parameters.toEqualTypeOf<[number, Limit]>();
  expectTypeOf(isWithinLimit).returns.toEqualTypeOf<boolean>();
});

test("withinCount の確認", () => {
  expect(withinCount([-1, 0, 1, 2], 1)).toBe(2);
  expect(withinCount([-1, 0, 1], "無制限")).toBe(2);
  expect(withinCount([], 0)).toBe(0);
  expectTypeOf(withinCount).toEqualTypeOf<(values: readonly number[], limit: Limit) => number>();
});
