// このファイルは書き換えないでください
import { expect, expectTypeOf, test } from "vitest";
import { parseOperator, symbolOf } from "../src/q08-15-parse-operator";
test("問15 parseOperator", () => {
  expect(parseOperator("*")).toBe("*");
  expect(() => parseOperator("%")).toThrow("演算子ではありません: %");
  expectTypeOf(parseOperator).parameters.toEqualTypeOf<[string]>();
  expectTypeOf(parseOperator).returns.toEqualTypeOf<"+" | "-" | "*" | "/">();
});

test("symbolOf の確認", () => {
  expect(symbolOf(" * ")).toBe("乗");
  expect(symbolOf("+")).toBe("加");
  expect(symbolOf("-")).toBe("減");
  expect(symbolOf("/")).toBe("除");
  expect(() => symbolOf(3)).toThrow(TypeError);
  expect(() => symbolOf("^")).toThrow(Error);
  expectTypeOf(symbolOf).toEqualTypeOf<(raw: unknown) => "加" | "減" | "乗" | "除">();
});
