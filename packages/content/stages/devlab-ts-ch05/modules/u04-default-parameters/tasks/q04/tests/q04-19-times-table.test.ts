// このファイルは書き換えないでください
import source from "../src/q04-19-times-table.ts?raw";
import { declaration } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { timesTable, multiples } from "../src/q04-19-times-table";
test("問19 timesTable", () => {
  expect(timesTable(2, 3)).toEqual([2, 4, 6]);
  expect(timesTable(3)).toHaveLength(9);
  expectTypeOf(timesTable).parameters.toEqualTypeOf<[number, number?]>();
  expectTypeOf(timesTable).returns.toEqualTypeOf<number[]>();
});

test("multiples の確認", () => {
  expect(multiples([2, 0, 3], 3, 4)).toStrictEqual([[4, 6], [], [6, 9]]);
  expect(multiples([1], undefined, 8)).toStrictEqual([[8, 9]]);
  expect(multiples([4], 0)).toStrictEqual([[]]);
  expect(multiples([0], 2, 0)).toStrictEqual([[0, 0]]);

  expectTypeOf(multiples).toEqualTypeOf<
    (rows: readonly number[], upTo?: number, min?: number) => number[][]
  >();
});

test("引数の書き方を確かめる", () => {
  expect(
    declaration(source, "timesTable").params.filter((p) => p.type === "AssignmentPattern").length,
  ).toBe(1);
});
