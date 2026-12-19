// このファイルは書き換えないでください
import source from "../src/q01-10-quote.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { quote, quotedWords } from "../src/q01-10-quote";
test("問10 quote", () => {
  expect(quote("abc")).toBe('"abc"');
  expectTypeOf(quote).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(quote).returns.toEqualTypeOf<string>();
});

test("quotedWords の確認", () => {
  expect(quotedWords([" A ", "", "B"])).toBe('"A","B"');
  expect(quotedWords([])).toBe("");
  expectTypeOf(quotedWords).toEqualTypeOf<(words: readonly string[]) => string>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "quote").kind).toBe("FunctionExpression");
  expect(functionKind(source, "quotedWords").kind).toBe("FunctionExpression");
});
