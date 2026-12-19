// このファイルは書き換えないでください
import source from "../src/q01-17-first-word.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstWord, heads } from "../src/q01-17-first-word";
test("問17 firstWord", () => {
  expect(firstWord("hello world")).toBe("hello");
  expect(firstWord("single")).toBe("single");
  expectTypeOf(firstWord).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(firstWord).returns.toEqualTypeOf<string>();
});

test("heads の確認", () => {
  expect(heads([" Ada may ", "ada light", " X ", ""])).toStrictEqual(["ada", "x"]);
  expect(heads([" A  B", "B  C"])).toStrictEqual(["a", "b"]);
  expect(heads([])).toStrictEqual([]);
  expectTypeOf(heads).toEqualTypeOf<(lines: readonly string[]) => string[]>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "firstWord").kind).toBe("ArrowFunctionExpression");
  expect(functionKind(source, "heads").kind).toBe("ArrowFunctionExpression");
});
