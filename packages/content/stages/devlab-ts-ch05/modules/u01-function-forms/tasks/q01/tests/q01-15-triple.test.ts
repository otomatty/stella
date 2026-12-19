// このファイルは書き換えないでください
import source from "../src/q01-15-triple.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { triple, tripleAll } from "../src/q01-15-triple";
test("問15 triple", () => {
  expect(triple(4)).toBe(12);
  expectTypeOf(triple).parameters.toEqualTypeOf<[number]>();
  expectTypeOf(triple).returns.toEqualTypeOf<number>();
});

test("tripleAll の確認", () => {
  expect(tripleAll(Object.freeze([2, null, -1, 0]))).toStrictEqual([6, -3, 0]);
  expect(tripleAll([null, null])).toStrictEqual([]);
  expect(tripleAll([])).toStrictEqual([]);
  expectTypeOf(tripleAll).toEqualTypeOf<(values: readonly (number | null)[]) => number[]>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "triple").kind).toBe("ArrowFunctionExpression");
  expect(functionKind(source, "tripleAll").kind).toBe("ArrowFunctionExpression");
});
