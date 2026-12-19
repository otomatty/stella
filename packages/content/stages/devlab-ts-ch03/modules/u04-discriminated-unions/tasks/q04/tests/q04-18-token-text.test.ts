// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { tokenText, type Token, expression } from "../src/q04-18-token-text";
test("問18 tokenText", () => {
  expectTypeOf<Token>().toEqualTypeOf<
    { type: "number"; value: number } | { type: "plus" } | { type: "minus" }
  >();
  expect(tokenText({ type: "number", value: 3 })).toBe("3");
  expect(tokenText({ type: "plus" })).toBe("+");
  expect(tokenText({ type: "minus" })).toBe("-");
  expectTypeOf(tokenText).parameters.toEqualTypeOf<[Token]>();
  expectTypeOf(tokenText).returns.toEqualTypeOf<string>();
});

test("expression の確認", () => {
  expect(
    expression([{ type: "number", value: 0 }, { type: "minus" }, { type: "number", value: 2 }]),
  ).toBe("0 - 2");
  expect(expression([{ type: "number", value: 9 }])).toBe("9");
  expect(expression([])).toBe(null);
  expect(expression([{ type: "plus" }, { type: "number", value: 1 }])).toBe(null);
  expect(expression([{ type: "number", value: 1 }, { type: "plus" }])).toBe(null);
  expect(
    expression([
      { type: "number", value: 1 },
      { type: "number", value: 2 },
    ]),
  ).toBe(null);
  expect(
    expression([
      { type: "number", value: 1 },
      { type: "plus" },
      { type: "minus" },
      { type: "number", value: 2 },
    ]),
  ).toBe(null);
  expectTypeOf(expression).toEqualTypeOf<(tokens: readonly Token[]) => string | null>();
});
