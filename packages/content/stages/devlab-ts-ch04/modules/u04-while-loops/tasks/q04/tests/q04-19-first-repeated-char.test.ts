// このファイルは書き換えないでください
import source from "../src/q04-19-first-repeated-char.ts?raw";
import { declaration, nodes } from "./syntax";
import { expect, expectTypeOf, test } from "vitest";
import { firstRepeatedChar, repeatedLetter } from "../src/q04-19-first-repeated-char";
test("問19 firstRepeatedChar", () => {
  expect(firstRepeatedChar("abcbd")).toBe("b");
  expect(firstRepeatedChar("abc")).toBeUndefined();
  expectTypeOf(firstRepeatedChar).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(firstRepeatedChar).returns.toEqualTypeOf<string | undefined>();
});

test("repeatedLetter の確認", () => {
  expect(repeatedLetter("  A9b ! B a")).toBe("b");
  expect(repeatedLetter("11aa")).toBe("a");
  expect(repeatedLetter("12345")).toBeUndefined();
  expect(repeatedLetter("a b c")).toBeUndefined();
  expectTypeOf(repeatedLetter).toEqualTypeOf<(text: string) => string | undefined>();
});

test("指定した繰り返しと中断方法を使う", () => {
  expect(
    nodes(declaration(source, "firstRepeatedChar").body, "BreakStatement").length,
    "firstRepeatedChar",
  ).toBeGreaterThan(0);
});
