// このファイルは書き換えないでください
import source from "../src/q01-13-is-multiple-of7.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isMultipleOf7, weekCounts } from "../src/q01-13-is-multiple-of7";
test("問13 isMultipleOf7", () => {
  expect(isMultipleOf7(21)).toBe(true);
  expect(isMultipleOf7(22)).toBe(false);
  expectTypeOf(isMultipleOf7).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isMultipleOf7).returns.toEqualTypeOf<boolean>();
});

test("weekCounts の確認", () => {
  expect(weekCounts([7, 0, -14, 9, 21])).toStrictEqual([1, 3]);
  expect(weekCounts([])).toStrictEqual([]);
  expectTypeOf(weekCounts).toEqualTypeOf<(days: readonly number[]) => number[]>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "isMultipleOf7").kind).toBe("FunctionExpression");
  expect(functionKind(source, "weekCounts").kind).toBe("FunctionExpression");
});
