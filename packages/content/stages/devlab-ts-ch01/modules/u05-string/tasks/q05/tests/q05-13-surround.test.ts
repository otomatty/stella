// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { surround, shortTag } from "../src/q05-13-surround";
test("問13 surround", () => {
  expect(surround("注意", "**")).toBe("**注意**");
  expect(surround("x", "")).toBe("x");
  expectTypeOf(surround).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(surround).returns.toEqualTypeOf<string>();
});

test("空の本文と複数文字の記号", () => {
  expect(surround("", "*")).toBe("**");
  expect(surround("text", "--")).toBe("--text--");
});

test("shortTag の確認", () => {
  expect(shortTag(" hello! ", "#")).toBe("#hello…#");
  expect(shortTag(" hello ", "#")).toBe("#hello#");
  expect(shortTag(" ", "#")).toBe("");
  expect(shortTag("あ", "**")).toBe("**あ**");
  expectTypeOf(shortTag).toEqualTypeOf<(text: string, mark: string) => string>();
});
