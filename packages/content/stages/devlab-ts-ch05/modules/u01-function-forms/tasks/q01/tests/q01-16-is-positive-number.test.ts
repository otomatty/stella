// このファイルは書き換えないでください
import source from "../src/q01-16-is-positive-number.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { isPositiveNumber, sumPositive } from "../src/q01-16-is-positive-number";
test("問16 isPositiveNumber", () => {
  expect(isPositiveNumber(1)).toBe(true);
  expect(isPositiveNumber(-1)).toBe(false);
  expectTypeOf(isPositiveNumber).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(isPositiveNumber).returns.toEqualTypeOf<boolean>();
});

test("sumPositive の確認", () => {
  expect(sumPositive([Infinity, 2, -1, 3])).toBe(5);
  expect(sumPositive([-2, 0, NaN])).toBe(0);
  expect(sumPositive([])).toBe(0);
  expectTypeOf(sumPositive).toEqualTypeOf<(values: readonly number[]) => number>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "isPositiveNumber").kind).toBe("ArrowFunctionExpression");
  expect(functionKind(source, "sumPositive").kind).toBe("ArrowFunctionExpression");
});
