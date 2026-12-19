// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseYesNo } from "../src/q08-03-parse-yes-no";
test("問3 parseYesNo", () => {
  expect(parseYesNo("YES")).toBe(true);
  expect(parseYesNo("0")).toBe(false);
  expect(() => parseYesNo("maybe")).toThrow("真偽値ではありません: maybe");
  expectTypeOf(parseYesNo).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseYesNo).returns.toEqualTypeOf<boolean>();
});

test("大文字と小文字の混在と余分な空白", () => {
  expect(parseYesNo("YeS")).toBe(true);
  expect(parseYesNo("fAlsE")).toBe(false);
  expect(() => parseYesNo(" 1")).toThrow(new Error("真偽値ではありません:  1"));
  expect(() => parseYesNo("")).toThrow(Error);
});
