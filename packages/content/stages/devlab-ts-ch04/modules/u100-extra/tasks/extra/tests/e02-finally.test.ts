import { describe, expect, expectTypeOf, test } from "vitest";
import { processAll, runUntilEnd } from "../src/e02-finally";

describe("processAll", () => {
  test("合計、エラー、ログを返す", () => {
    expect(processAll(["1", "x", '"a"', "2"])).toEqual({
      total: 3,
      errors: ["読めません: x", '数値ではありません: "a"'],
      log: ["done: 1", "done: x", 'done: "a"', "done: 2"],
    });
  });

  test("空の配列", () => {
    expect(processAll([])).toEqual({ total: 0, errors: [], log: [] });
  });

  test("引数と戻り値の型", () => {
    expectTypeOf(processAll).parameters.toEqualTypeOf<[readonly string[]]>();
    expectTypeOf(processAll).returns.toEqualTypeOf<{
      total: number;
      errors: string[];
      log: string[];
    }>();
  });
});

test("runUntilEnd の確認", () => {
  expect(runUntilEnd([" 2 ", " ", "x", "null", "-1", " END ", "7"])).toStrictEqual({
    total: 1,
    errors: ["読めません: x", "数値ではありません: null"],
    log: ["done: 2", "done: x", "done: null", "done: -1"],
  });
  expect(runUntilEnd(["END"])).toStrictEqual({ total: 0, errors: [], log: [] });
  expect(runUntilEnd(["0"])).toStrictEqual({ total: 0, errors: [], log: ["done: 0"] });
  expectTypeOf(runUntilEnd).toEqualTypeOf<
    (lines: readonly string[]) => { total: number; errors: string[]; log: string[] }
  >();
});
