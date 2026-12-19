// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sumValues, updateTotals } from "../src/q02-20-sum-values";
test("問20 sumValues", () => {
  expect(sumValues({ a: 1, b: 2 })).toBe(3);
  expect(sumValues({})).toBe(0);
  expectTypeOf(sumValues).parameters.toEqualTypeOf<[{ [key: string]: number }]>();
  expectTypeOf(sumValues).returns.toEqualTypeOf<number>();
});

test("updateTotals の確認", () => {
  expect(
    updateTotals(
      { a: 2 },
      [
        ["a", 3],
        ["b", -1],
      ],
      [],
    ),
  ).toBe(5);
  expect(updateTotals({}, [], [])).toBe(0);
  expectTypeOf(updateTotals).toEqualTypeOf<
    (
      totals: { [key: string]: number },
      entries: readonly [string, number][],
      log: string[],
    ) => number
  >();
  const totals = { a: 3 };
  const log = ["前"];
  expect(
    updateTotals(
      totals,
      [
        ["b", 0],
        ["a", 5],
        ["b", 2],
        ["c", NaN],
        ["a", 1],
      ],
      log,
    ),
  ).toBe(11);
  expect(totals).toStrictEqual({ a: 9, b: 2 });
  expect(log).toStrictEqual(["前", "除外: b", "除外: c", "合計: 11"]);
});
