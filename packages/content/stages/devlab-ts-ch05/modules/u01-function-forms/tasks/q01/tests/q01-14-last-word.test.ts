// このファイルは書き換えないでください
import source from "../src/q01-14-last-word.ts?raw";
import { functionKind } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { lastWord, lastInitial } from "../src/q01-14-last-word";
test("問14 lastWord", () => {
  expect(lastWord("hello big world")).toBe("world");
  expect(lastWord("single")).toBe("single");
  expectTypeOf(lastWord).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(lastWord).returns.toEqualTypeOf<string>();
});

test("lastInitial の確認", () => {
  expect(lastInitial(" Ada  lin ")).toBe("L");
  expect(lastInitial(null)).toBe("?");
  expect(lastInitial("  ")).toBe("?");
  expectTypeOf(lastInitial).toEqualTypeOf<(text: string | null) => string>();
});

test("関数の書き方と引数・戻り値の注釈", () => {
  expect(functionKind(source, "lastWord").kind).toBe("FunctionExpression");
  expect(functionKind(source, "lastInitial").kind).toBe("FunctionExpression");
});
