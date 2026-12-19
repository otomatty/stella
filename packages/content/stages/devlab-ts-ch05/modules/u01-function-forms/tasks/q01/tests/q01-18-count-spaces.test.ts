// このファイルは書き換えないでください
import source from "../src/q01-18-count-spaces.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { countSpaces, wideGaps } from "../src/q01-18-count-spaces";
test("問18 countSpaces", () => {
  expect(countSpaces("a b c")).toBe(2);
  expect(countSpaces("abc")).toBe(0);
  expectTypeOf(countSpaces).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(countSpaces).returns.toEqualTypeOf<number>();
});

test("wideGaps の確認", () => {
  expect(wideGaps([" A B  ", "a  b", "", "a b c"], 1)).toStrictEqual([2, 4]);
  expect(wideGaps([" a "], 0)).toStrictEqual([]);
  expect(wideGaps([], 1)).toStrictEqual([]);
  expectTypeOf(wideGaps).toEqualTypeOf<(lines: readonly string[], limit: number) => number[]>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "countSpaces").kind).toBe("ArrowFunctionExpression");
  expect(functionKind(source, "wideGaps").kind).toBe("ArrowFunctionExpression");
});
