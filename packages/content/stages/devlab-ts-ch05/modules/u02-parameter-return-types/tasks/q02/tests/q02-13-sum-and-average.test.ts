// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { sumAndAverage, recordAverage } from "../src/q02-13-sum-and-average";
test("問13 sumAndAverage", () => {
  expect(sumAndAverage([1, 2, 3])).toEqual({ sum: 6, average: 2 });
  expect(sumAndAverage([])).toEqual({ sum: 0, average: 0 });
  expectTypeOf(sumAndAverage).parameters.toEqualTypeOf<[readonly number[]]>();
  expectTypeOf(sumAndAverage).returns.toEqualTypeOf<{ sum: number; average: number }>();
});

test("recordAverage の確認", () => {
  expectTypeOf(recordAverage).toEqualTypeOf<(lines: string[], values: readonly number[]) => void>();
  const log = ["先頭"];
  recordAverage(log, Object.freeze([2, 3]));
  expect(log).toStrictEqual(["先頭", "合計5、平均2.5"]);
  recordAverage(log, []);
  expect(log).toStrictEqual(["先頭", "合計5、平均2.5", "対象なし"]);
});
