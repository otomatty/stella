// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { commandArgs, numericArgs, validPairs } from "../src/q08-18-command-args";
test("問18 commandArgs", () => {
  expect(commandArgs("add  1   2")).toEqual(["1", "2"]);
  expect(commandArgs("help")).toEqual([]);
  expect(commandArgs("")).toEqual([]);
  expectTypeOf(commandArgs).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(commandArgs).returns.toEqualTypeOf<string[]>();
});

test("numericArgs の確認", () => {
  expect(numericArgs(" add   -2  0.5")).toStrictEqual([-2, 0.5]);
  expect(numericArgs("add 1")).toBe(null);
  expect(numericArgs("add 1 2 3")).toBe(null);
  expect(numericArgs("add 1 Infinity")).toBe(null);
  expect(numericArgs("  ")).toBe(null);
  expectTypeOf(numericArgs).toEqualTypeOf<(line: string) => number[] | null>();
});

test("validPairs の確認", () => {
  expect(validPairs(["x 0 0", "x ?", "v 2 -1"])).toStrictEqual([
    [0, 0],
    [2, -1],
  ]);
  expect(validPairs(["x 1 2 3", "x"])).toStrictEqual([]);
  expect(validPairs([])).toStrictEqual([]);
  expect(
    validPairs([null, ["x 3 4"], 12, "x 2 -3", { toString: () => "x 6 7" }, "x 0 0"]),
  ).toStrictEqual([
    [2, -3],
    [0, 0],
  ]);
  expectTypeOf(validPairs).toEqualTypeOf<(lines: readonly unknown[]) => [number, number][]>();
});
