// このファイルは書き換えないでください
import source from "../src/q05-11-sum-record.ts?raw";
import { typeOperators } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { sumRecord, averages } from "../src/q05-11-sum-record";
test("問11 sumRecord", () => {
  expect(sumRecord({ a: 1, b: 2 })).toBe(3);
  expect(sumRecord({})).toBe(0);
  expectTypeOf(sumRecord).parameters.toEqualTypeOf<[Record<string, number>]>();
  expectTypeOf(sumRecord).returns.toEqualTypeOf<number>();
});

test("averages の確認", () => {
  expect(averages([{}, { a: 1, b: 2 }, { x: 0 }])).toStrictEqual([undefined, 1.5, 0]);
  expect(averages([])).toStrictEqual([]);
  expectTypeOf(averages).toEqualTypeOf<
    (data: readonly Record<string, number>[]) => (number | undefined)[]
  >();
});

test("指定された型の作り方を確認する", () => {
  const tagssumRecord = typeOperators(source, "sumRecord");
  expect(tagssumRecord, "sumRecord").toContain("Record");
});
